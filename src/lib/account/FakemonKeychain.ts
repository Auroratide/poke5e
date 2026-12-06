import { get as getStoreValue } from "svelte/store"
import type { OwnedResourceKeychain } from "./OwnedResourceKeychain"
import { User } from "./User"

export const FakemonKeychain: OwnedResourceKeychain = {
	get: (readKey) => getStoreValue(User)?.keychains.fakemon.get(readKey),
	add: async (resources) => (await User.current()).keychains.fakemon.add(resources),
	remove: async (readKey) => (await User.current()).keychains.fakemon.remove(readKey),
	list: async () => (await User.current()).keychains.fakemon.list(),
}
