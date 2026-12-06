import { get as getStoreValue } from "svelte/store"
import type { OwnedResourceKeychain } from "./OwnedResourceKeychain"
import { getCurrentUser, User } from "./User"

export const FakemonKeychain: OwnedResourceKeychain = {
	get: (readKey) => getStoreValue(User)?.keychains.fakemon.get(readKey),
	add: async (resources) => (await getCurrentUser()).keychains.fakemon.add(resources),
	remove: async (readKey) => (await getCurrentUser()).keychains.fakemon.remove(readKey),
	list: async () => (await getCurrentUser()).keychains.fakemon.list(),
}
