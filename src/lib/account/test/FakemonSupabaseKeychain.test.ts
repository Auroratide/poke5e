import { describe, expect, test, beforeEach, vi } from "vitest"
import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import { PUBLIC_SUPABASE_KEY, PUBLIC_SUPABASE_URL } from "$env/static/public"
import { FakemonSupabaseKeychain } from "../FakemonSupabaseKeychain"
import type { OwnedResource } from "../OwnedResourceKeychain"
import { fakeKey } from "$lib/test/id"

async function newSignedInClient(): Promise<SupabaseClient> {
	const client = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_KEY, {
		auth: { persistSession: false, autoRefreshToken: false, storageKey: `test-${crypto.randomUUID()}` },
	})

	const { error } = await client.auth.signUp({
		email: `keychain-${crypto.randomUUID()}@example.com`,
		password: crypto.randomUUID(),
	})
	if (error) throw error

	return client
}

const asOwned = (): OwnedResource => ({ readKey: fakeKey(), writeKey: fakeKey(16) })
const asViewOnly = (): OwnedResource => ({ readKey: fakeKey() })

describe("FakemonSupabaseKeychain", () => {
	let client: SupabaseClient
	let keychain: FakemonSupabaseKeychain

	beforeEach(async () => {
		client = await newSignedInClient()
		keychain = new FakemonSupabaseKeychain(client)
	})

	test("adding, listing, and removing", async () => {
		expect(await keychain.list()).toEqual([])

		const drakeon = asOwned()
		const eeveon = asViewOnly()
		await keychain.add([drakeon, eeveon])

		expect(await keychain.list()).toEqual([drakeon, eeveon])
		expect(keychain.get(drakeon.readKey)).toEqual(drakeon)

		await keychain.remove(drakeon.readKey)

		expect(keychain.get(drakeon.readKey)).toBeUndefined()
		expect(await keychain.list()).toEqual([eeveon])
	})

	test("loading then getting", async () => {
		const drakeon = asOwned()
		await keychain.add([drakeon])

		// e.g. a fresh page load
		keychain = new FakemonSupabaseKeychain(client)
		expect(keychain.get(drakeon.readKey)).toBeUndefined()

		await keychain.load()
		expect(keychain.get(drakeon.readKey)).toEqual(drakeon)
	})

	test("a missing writeKey never erases a known one", async () => {
		const drakeon = asOwned()
		await keychain.add([drakeon])
		await keychain.add([{ readKey: drakeon.readKey }])

		expect(keychain.get(drakeon.readKey)).toEqual(drakeon)

		// and the account agrees
		await keychain.reload()
		expect(keychain.get(drakeon.readKey)).toEqual(drakeon)
	})

	test("adds and lists more than one page at a time", async () => {
		const many = Array.from({ length: 450 }, () => asOwned())
		await keychain.add(many)

		const fresh = new FakemonSupabaseKeychain(client)
		expect(await fresh.list()).toEqual(many)
	})

	test("load only fetches once; reload picks up changes from elsewhere", async () => {
		await keychain.load()

		// added from "another device"
		const drakeon = asOwned()
		await new FakemonSupabaseKeychain(client).add([drakeon])

		await keychain.load()
		expect(keychain.get(drakeon.readKey)).toBeUndefined()

		await keychain.reload()
		expect(keychain.get(drakeon.readKey)).toEqual(drakeon)
	})

	test("users do not see each other's fakemon", async () => {
		const iris = new FakemonSupabaseKeychain(await newSignedInClient())
		const renibel = new FakemonSupabaseKeychain(await newSignedInClient())

		const drakeon = asOwned()
		await iris.add([drakeon])

		expect(await renibel.list()).toEqual([])
		expect(renibel.get(drakeon.readKey)).toBeUndefined()
	})

	test("signed out clients cannot use the keychain", async () => {
		const client = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_KEY, {
			auth: { persistSession: false, autoRefreshToken: false, storageKey: `test-${crypto.randomUUID()}` },
		})
		const keychain = new FakemonSupabaseKeychain(client)

		await expect(keychain.list()).rejects.toThrow()
		await expect(keychain.add([asOwned()])).rejects.toThrow()
	})

	test("do not call add if it was already added", async () => {
		const spy = vi.spyOn(client, "rpc")
		const drakeon = asOwned()
		await keychain.add([drakeon])
		await keychain.add([drakeon])

		const addCalls = spy.mock.calls.filter(([name]) => name === "add_my_resources")
		expect(addCalls).toHaveLength(1)
	})
})
