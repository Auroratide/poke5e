import { describe, test, expect, vi } from "vitest"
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

test("refreshing the token keeps the same user", async () => {
	const client = testSupabaseClient()
	const userStore = createStore(client)
	await UserActions.signUp(client)
	const before = await waitForStore(userStore, (it) => it?.type === "account")

	const { error } = await client.auth.refreshSession()
	if (error) throw error

	expect(get(userStore)).toBe(before)
})

describe("current", () => {
	test("waits until the user is known", async () => {
		const userStore = createStore(testSupabaseClient())
		expect(get(userStore)).toBeUndefined()

		const user = await userStore.current()

		expect(user.type).toEqual("anonymous")
		expect(get(userStore)).toBe(user)
	})

	test("is the signed in user after signing in", async () => {
		const client = testSupabaseClient()
		const userStore = createStore(client)
		const userId = await UserActions.signUp(client)
		await waitForStore(userStore, (it) => it?.type === "account")

		const user = await userStore.current()

		expect(user.type).toEqual("account")
		expect(user.info.id).toEqual(userId)
	})
})

describe("onChange", () => {
	test("is not triggered when the user first becomes known", async () => {
		const userStore = createStore(testSupabaseClient())
		const callback = vi.fn()

		userStore.onChange(callback)
		await userStore.current()

		expect(callback).not.toHaveBeenCalled()
	})

	test("is triggered when signing in, with the new and previous users", async () => {
		const client = testSupabaseClient()
		const userStore = createStore(client)
		const anonymous = await userStore.current()

		const callback = vi.fn()
		userStore.onChange(callback)

		await UserActions.signUp(client)
		const account = await waitForStore(userStore, (it) => it?.type === "account")

		expect(callback).toHaveBeenCalledExactlyOnceWith(account, anonymous)
	})

	test("is triggered when signing out", async () => {
		const client = testSupabaseClient()
		const userStore = createStore(client)
		await UserActions.signUp(client)
		const account = await waitForStore(userStore, (it) => it?.type === "account")

		const callback = vi.fn()
		userStore.onChange(callback)

		await UserActions.signOut(client)
		const anonymous = await waitForStore(userStore, (it) => it?.type === "anonymous")

		expect(callback).toHaveBeenCalledExactlyOnceWith(anonymous, account)
	})

	test("is not triggered when the token refreshes", async () => {
		const client = testSupabaseClient()
		const userStore = createStore(client)
		await UserActions.signUp(client)
		await waitForStore(userStore, (it) => it?.type === "account")

		const callback = vi.fn()
		userStore.onChange(callback)

		const { error } = await client.auth.refreshSession()
		if (error) throw error

		expect(callback).not.toHaveBeenCalled()
	})

	test("stops being triggered after unsubscribing", async () => {
		const client = testSupabaseClient()
		const userStore = createStore(client)
		await userStore.current()

		const callback = vi.fn()
		const unsubscribe = userStore.onChange(callback)
		unsubscribe()

		await UserActions.signUp(client)
		await waitForStore(userStore, (it) => it?.type === "account")

		expect(callback).not.toHaveBeenCalled()
	})
})
