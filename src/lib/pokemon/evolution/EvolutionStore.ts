import { derived, get, writable, type Readable, type Unsubscriber, type Writable } from "svelte/store"
import { Evolution } from "./Evolution"
import { EvolutionForest } from "./EvolutionForest"
import { SpeciesIdentifier } from "$lib/poke5e/species"
import { provider } from "./data"
import type { Data } from "$lib/DataClass"
import type { EvolutionWriteKeys } from "./data/EvolutionDataProvider"
import { cachedReadable } from "$lib/utils/store"
import { srdStore } from "$lib/site/stores"
import { FakemonKeychain } from "$lib/account"
import { User } from "$lib/account/User"
import { browser } from "$app/environment"

const fetchedCanonEvolutions = srdStore<EvolutionForest>((client) =>
	client.evolutions.all()
		.then((json) => json.values.map(Evolution.fromJson))
		.then((evolutions) => evolutions.filter((it) => !it.nonCanon))
		.then((evolutions) => new EvolutionForest(evolutions)),
)

export const canonEvolutions: Readable<EvolutionForest | undefined> = derived(fetchedCanonEvolutions, (it) => it.result)

export const allEvolutions = cachedReadable<EvolutionForest>(undefined, (set) => {
	let unsub: Unsubscriber = undefined
	unsub = canonEvolutions.subscribe((canonEvolutions) => {
		if (canonEvolutions != null) {
			set(canonEvolutions.clone())
			unsub?.()
		}
	})
})

export type EvolutionUpdate = {
	type: "upsert" | "remove"
	evolution: Evolution,
	writeKeys: EvolutionWriteKeys,
	originalKeys?: EvolutionWriteKeys,
}

export interface EvolutionStore {
	get: (species: SpeciesIdentifier) => Readable<EvolutionForest | undefined>
	all: () => Readable<EvolutionForest | undefined>
	update: (updates: EvolutionUpdate[]) => Promise<void>
	canonList: () => Readable<EvolutionForest | undefined>
}

function createStore(): EvolutionStore {
	const retrievedSpeciesStore = new Map<Data<SpeciesIdentifier>, Writable<boolean>>()
	const allRetrieved = writable(false)

	// all() fetches evolutions for the user's fakemon; a different user has
	// different fakemon, so fetch again when the user changes
	if (browser) {
		let previous: User | undefined = undefined
		User.subscribe((user) => {
			if (user == null) return
			if (previous != null && previous !== user) {
				allRetrieved.set(false)
			}
			previous = user
		})
	}

	const hasBeenRetrieved = (species: SpeciesIdentifier) => {
		if (!retrievedSpeciesStore.has(species.data)) {
			retrievedSpeciesStore.set(species.data, writable(!species.isFakemon()))
		}

		return retrievedSpeciesStore.get(species.data)
	}

	const didRetrieve = (species: SpeciesIdentifier) => {
		if (!retrievedSpeciesStore.has(species.data)) {
			retrievedSpeciesStore.set(species.data, writable(true))
		} else {
			retrievedSpeciesStore.get(species.data)?.set(true)
		}
	}

	// Needed in order to recursively refetch an entire evo line reliably
	const reset = (evolution: Evolution) => {
		retrievedSpeciesStore.get(evolution.from.data)?.set(false)
		retrievedSpeciesStore.get(evolution.to.data)?.set(false)
	}

	return {
		get: (species: SpeciesIdentifier) => {
			const hasBeenRetrievedStore = hasBeenRetrieved(species)

			return derived([allEvolutions, hasBeenRetrievedStore], ([forest, hasBeenRetrievedValue]) => {
				if (forest == null) return undefined

				if (!hasBeenRetrievedValue) {
					provider.get(species).then((evolutions) => {
						forest.addAll(evolutions)
						hasBeenRetrievedStore.set(true)
					})

					return undefined
				}

				return forest
			})
		},

		all: () => {
			return derived([allEvolutions, allRetrieved], ([forest, hasBeenRetrieved]) => {
				if (forest == null) return undefined

				if (!hasBeenRetrieved) {
					FakemonKeychain.list().then((list) => {
						return Promise.all(list.map((info) => {
							const species = SpeciesIdentifier.fromFakemonReadKey(info.readKey)

							return provider.get(species).then((evolutions) => {
								forest.addAll(evolutions)
								didRetrieve(species)
							})
						}))
					}).then(() => {
						allRetrieved.set(true)
					})

					return undefined
				}

				return forest
			})
		},

		update: async (updates: EvolutionUpdate[]) => {
			const forest = get(allEvolutions)
			if (forest == null) {
				// TODO!!!!!!!!!
				throw new Error("Theoretically unreachable")
			}

			const toReset: Evolution[] = []

			await Promise.all(updates.map(async (update) => {
				if (update.type === "upsert" && update.evolution.isDraft()) {
					const addedEvolution = await provider.add(update.evolution.data, update.writeKeys)

					forest.addAll([addedEvolution])
					toReset.push(addedEvolution)
				} else if (update.type === "upsert") {
					const updatedEvolution = await provider.update(update.evolution, update.writeKeys, update.originalKeys)

					forest.update(updatedEvolution)
					toReset.push(updatedEvolution)
				} else if (update.type === "remove") {
					await provider.remove(update.evolution.id, update.writeKeys)

					forest.remove(update.evolution)
				}
			}))

			// must happen after all updates to not refetch old evolutions
			toReset.forEach((it) => reset(it))
		},

		canonList: () => canonEvolutions,
	}
}

export const EvolutionStore = createStore()
