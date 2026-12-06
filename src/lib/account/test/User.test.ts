import { test, expect } from "vitest"
import { createStore } from "../User"
import { testSupabaseClient } from "$lib/test/supabase"
import { get } from "svelte/store"
import { waitForStore } from "$lib/test/store"
import { UserActions } from "./actions"

test("anonymous when no one is signed in", async () => {
	const userStore = createStore(testSupabaseClient())

	expect(get(userStore)).toBeUndefined()

	const user = await waitForStore(userStore)
	expect(user.type).toEqual("anonymous")
})

test("signing in uses account", async () => {
	const client = testSupabaseClient()
	const userStore = createStore(client)
	await waitForStore(userStore)

	const userId = await UserActions.signUp(client)

	const user = await waitForStore(userStore, (it) => it?.type === "account")
	expect(user.info.id).toEqual(userId)
})

test("signing out goes back to being anonymous", async () => {
	const client = testSupabaseClient()
	const userStore = createStore(client)
	await waitForStore(userStore)
	await UserActions.signUp(client)
	await waitForStore(userStore, (it) => it?.type === "account")

	await UserActions.signOut(client)
	const user = await waitForStore(userStore, (it) => it?.type === "anonymous")
	expect(user.type).toEqual("anonymous")
})
