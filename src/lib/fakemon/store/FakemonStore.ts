import { derived, writable, type Readable } from "svelte/store"
import type { DraftFakemon, Fakemon, ReadKey, WriteKey } from "../Fakemon"
import { createSingleFakemonStore, createStoredFakemon, type SingleFakemonStore, type SingleStoredFakemon } from "./SingleFakemonStore"
import { provider } from "../data"
import { createFakemonListStore, type FakemonListStore } from "./FakemonListStore"
import { provider as evoProvider } from "$lib/pokemon/evolution/data"
import { TagList } from "$lib/poke5e/tags"
import { FakemonKeychain } from "$lib/account"
import { User } from "$lib/account/User"
import { browser } from "$app/environment"

export type StoredFakemon = Record<ReadKey, SingleStoredFakemon>

export interface FakemonStore {
	get: (key: ReadKey) => Promise<SingleFakemonStore>
	new: (fakemon: DraftFakemon) => Promise<Fakemon>
	all: () => Promise<FakemonListStore>
	tags: () => Readable<TagList>,
	getWriteKey: (key: ReadKey) => WriteKey | undefined
	invalidateList: () => void
	reset: () => Promise<void>
}

export function createStore(): FakemonStore {
	const fakemonStore = writable<StoredFakemon>({})
	let promises: Record<ReadKey, Promise<SingleFakemonStore | undefined>> = {}
	let listPromise: Promise<FakemonListStore> = undefined

	const getOne = (key: ReadKey) => {
		if (promises[key] != null) return

		promises[key] = provider.getByReadKey(key).then((fakemon) => {
			if (fakemon == null) return undefined

			const store = createStoredFakemon(fakemon, fakemonStore)

			fakemonStore.update((prev) => ({
				...prev,
				[fakemon.data.readKey]: store,
			}))

			return createSingleFakemonStore(store, fakemonStore)
		})
	}

	return {
		get: async (key: ReadKey): Promise<SingleFakemonStore> => {
			if (promises[key] == null) {
				promises[key] = provider.getByReadKey(key).then((fakemon) => {
					if (fakemon == null) return undefined

					evoProvider.get(fakemon.species.id).then((evos) => {
						evos.forEach((evo) => {
							if (evo.from.isFakemon()) {
								getOne(evo.from.toFakemonReadKey())
							}

							if (evo.to.isFakemon()) {
								getOne(evo.to.toFakemonReadKey())
							}
						})
					})

					const storedFakemon = createStoredFakemon(fakemon, fakemonStore)

					fakemonStore.update((prev) => ({
						...prev,
						[fakemon.data.readKey]: storedFakemon,
					}))

					return createSingleFakemonStore(storedFakemon, fakemonStore)
				})
			}

			return promises[key]
		},

		new: async (fakemon: DraftFakemon): Promise<Fakemon> => {
			return provider.add(fakemon).then((result) => {
				const storedFakemon = createStoredFakemon(result, fakemonStore)
				const singlePokemonStore = createSingleFakemonStore(storedFakemon, fakemonStore)
				promises[result.data.readKey] = Promise.resolve(singlePokemonStore)

				fakemonStore.update((prev) => ({
					...prev,
					[result.data.readKey]: storedFakemon,
				}))

				return result
			})
		},

		all: async (): Promise<FakemonListStore> => {
			if (listPromise == null) {
				listPromise = provider.getAllKnown().then((fakemon) => {
					return createFakemonListStore(fakemon, fakemonStore)
				})
			}

			return listPromise
		},

		tags: () => {
			return derived(fakemonStore, (fakemon) => {
				return Object.values(fakemon).reduce((tags, f) =>
					TagList.merge(tags, f.value.tags), TagList.empty(),
				)
			})
		},

		getWriteKey: (key: ReadKey): WriteKey | undefined => {
			return FakemonKeychain.get(key)?.writeKey
		},
		
		invalidateList: () => {
			listPromise = undefined
		},

		reset: async () => {
			promises = {}
			listPromise = undefined
			fakemonStore.set({})
		},
	}
}

export const fakemonStore = createStore()

// Start over when the user changes
if (browser) {
	let previous: User | undefined = undefined
	User.subscribe((user) => {
		if (user == null) return
		if (previous != null && previous !== user) {
			fakemonStore.reset()
		}
		previous = user
	})
}
