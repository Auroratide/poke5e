import { browser } from "$app/environment"
import { supabase } from "$lib/supabase"
import { get, readable, writable, type Readable, type Unsubscriber } from "svelte/store"
import type { OwnedResourceKeychain } from "./OwnedResourceKeychain"
import { DeviceId } from "$lib/site/device"
import { FakemonLocalKeychain } from "./FakemonLocalKeychain"
import type { AuthSession, SupabaseClient } from "@supabase/supabase-js"

export type UserId = string

export type UserInfo = {
	id: UserId,
}

export type User = {
	type: "anonymous" | "account",
	info: UserInfo,
	keychains: {
		fakemon: OwnedResourceKeychain,
	},
}

function anonymousUser(): User {
	return {
		type: "anonymous",
		info: {
			id: DeviceId.get(),
		},
		keychains: {
			fakemon: FakemonLocalKeychain,
		},
	}
}

function accountUser(_client: SupabaseClient, session: AuthSession): User {
	return {
		type: "account",
		info: {
			id: session.user.id,
		},
		keychains: {
			// fakemon: new FakemonSupabaseKeychain(_client),
			// tmp: for now, only use the local keychain
			fakemon: FakemonLocalKeychain,
		},
	}
}

export type UserStore = Readable<User | undefined> & {
	/** The current user, waiting first if the auth state isn't known yet */
	current: () => Promise<User>,
	/** Triggered when the user changes */
	onChange: (callback: (current: User, prev: User) => void) => Unsubscriber,
}

function awaitUser(store: Readable<User | undefined>): Promise<User> {
	return new Promise((resolve) => {
		let done = false
		let unsubscribe: (() => void) | undefined = undefined

		unsubscribe = store.subscribe((user) => {
			if (done || user == null) return
			done = true
			resolve(user)
			unsubscribe?.()
		})

		// subscribe() calls back synchronously, before unsubscribe is assigned
		if (done) unsubscribe?.()
	})
}

function onUserChange(store: Readable<User | undefined>, callback: (current: User, prev: User) => void) {
	let previous: User | undefined = undefined
	return store.subscribe((user) => {
		if (user == null) return
		if (previous != null && previous !== user) {
			callback(user, previous)
		}
		previous = user
	})
}

export function createStore(client: SupabaseClient): UserStore {
	const user = writable<User | undefined>(undefined)

	client.auth.onAuthStateChange((_event, session) => {
		const previous = get(user)
	
		// ignore if same user; can happen when token refreshes
		const isSameUser = previous != null && (previous.type === "account" ? previous.info.id === session?.user.id : session == null)
		if (isSameUser) return
	
		user.set(session == null ? anonymousUser() : accountUser(client, session))
	})

	return {
		subscribe: user.subscribe,
		current: () => awaitUser(user),
		onChange: (callback: (current: User, prev: User) => void) => onUserChange(user, callback),
	}
}

/**
 * When undefined, that means the user is loading.
 */
export const User: UserStore = browser ? createStore(supabase) : {
	subscribe: readable(undefined).subscribe,
	current: () => Promise.reject(new Error("The current user is only known in the browser.")),
	onChange: () => () => {},
}
