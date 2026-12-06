import { derived, writable, type Readable } from "svelte/store"
import type { DraftFakemon, Fakemon, ReadKey, WriteKey } from "../Fakemon"
import { createSingleFakemonStore, createStoredFakemon, type SingleFakemonStore, type SingleStoredFakemon } from "./SingleFakemonStore"
import { provider } from "../data"
import { createFakemonListStore, type FakemonListStore } from "./FakemonListStore"
import { provider as evoProvider } from "$lib/pokemon/evolution/data"
import { TagList } from "$lib/poke5e/tags"
import { FakemonKeychain } from "$lib/account"
import { User } from "$lib/account/User"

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

	const getAllKnownForUser = async (): Promise<Fakemon[]> => {
		const user = await User.current()
		const keys = await user.keychains.fakemon.list()

		const fakemon = await Promise.all(keys.map((it) => provider.getByReadKey(it.readKey)))
		return fakemon.filter((it) => it != null)
	}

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
			const result = await provider.add(fakemon)

			// remember the new fakemon's keys, so its creator can edit it
			const user = await User.current()
			await user.keychains.fakemon.add([{
				readKey: result.data.readKey,
				writeKey: result.data.writeKey,
			}])

			const storedFakemon = createStoredFakemon(result, fakemonStore)
			const singlePokemonStore = createSingleFakemonStore(storedFakemon, fakemonStore)
			promises[result.data.readKey] = Promise.resolve(singlePokemonStore)

			fakemonStore.update((prev) => ({
				...prev,
				[result.data.readKey]: storedFakemon,
			}))

			return result
		},

		all: async (): Promise<FakemonListStore> => {
			if (listPromise == null) {
				listPromise = getAllKnownForUser().then((fakemon) => {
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

// start over when the user changes
User.onChange(() => {
	fakemonStore.reset()
})
