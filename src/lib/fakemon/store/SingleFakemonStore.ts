import type { Unsubscriber, Writable } from "svelte/store"
import type { Fakemon, WriteKey } from "../Fakemon"
import type { StoredFakemon } from "./FakemonStore"
import { FakemonStoreUpdater } from "./FakemonUpdater"
import { provider } from "../data"
import { FakemonTags } from "./FakemonTags"
import { FakemonKeychain } from "$lib/account"
import { User } from "$lib/account/User"

export type SingleStoredFakemon = {
	value: Fakemon,
	update?: FakemonStoreUpdater,
	tags: FakemonTags,
}

export type SingleFakemonStore = {
	subscribe: (run: (value: SingleStoredFakemon) => void) => Unsubscriber,
	verifyAccess: (writeKey: WriteKey) => Promise<boolean>,
	remove: () => Promise<void>,
}

export function createStoredFakemon(fakemon: Fakemon, fakemonStore: Writable<StoredFakemon>): SingleStoredFakemon {
	return {
		value: fakemon,
		update: fakemon.data.writeKey != null ? new FakemonStoreUpdater(
			provider,
			fakemonStore,
		) : undefined,
		tags: new FakemonTags(provider, fakemonStore),
	}
}

export function createSingleFakemonStore(storedFakemon: SingleStoredFakemon, fakemonStore: Writable<StoredFakemon>): SingleFakemonStore {
	return {
		subscribe: (run: (value: SingleStoredFakemon) => void) => {
			return fakemonStore.subscribe((all) => {
				run(all[storedFakemon.value.data.readKey] ?? storedFakemon)
			})
		},
		verifyAccess: async (writeKey: WriteKey) => {
			const isVerified = await provider.verifyWriteKey(storedFakemon.value, writeKey)
			if (isVerified) {
				const user = await User.current()
				await user.keychains.fakemon.add([{
					readKey: storedFakemon.value.data.readKey,
					writeKey: writeKey,
				}])

				fakemonStore.update((prev) => ({
					...prev,
					[storedFakemon.value.data.readKey]: createStoredFakemon(storedFakemon.value.copy({
						writeKey: writeKey,
					}), fakemonStore),
				}))
			}

			return isVerified
		},
		remove: async () => {
			fakemonStore.update((prev) => {
				const {
					// eslint-disable-next-line @typescript-eslint/no-unused-vars
					[storedFakemon.value.data.readKey]: _,
					...rest
				} = prev

				return rest
			})

			await FakemonKeychain.remove(storedFakemon.value.data.readKey)
		},
	}
}
