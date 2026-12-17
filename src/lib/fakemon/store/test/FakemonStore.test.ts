import { get } from "svelte/store"
import { test, expect, vi, beforeEach } from "vitest"
import { provider } from "$lib/fakemon/data"
import { provider as evoProvider } from "$lib/pokemon/evolution/data"
import { createStore, type FakemonStore } from "../FakemonStore"
import { stubFakemon } from "$lib/fakemon/test/stubs"
import type { ImageInputValue } from "$lib/ui/forms"
import { stubImageFile } from "$lib/test/files"
import { stubPokemonSpecies } from "$lib/poke5e/species/test/stubs"
import { SpeciesMedia } from "$lib/poke5e/species/media"
import { stubEvolution } from "$lib/pokemon/evolution/test/stubs"
import { waitForStore } from "$lib/test/store"
import { TagList, TagsLocalStorage } from "$lib/poke5e/tags"
import { User } from "$lib/account/User"
import type { Fakemon } from "$lib/fakemon"

async function userHasFakemonOnKeychain(...fakemon: Fakemon[]) {
	const user = await User.current()
	await user.keychains.fakemon.add(fakemon.map((it) => ({
		readKey: it.data.readKey,
		writeKey: it.data.writeKey,
	})))
}

let fakemonStore: FakemonStore

beforeEach(() => {
	fakemonStore = createStore()
	fakemonStore.reset()
})

test("new fakemon", async () => {
	// given: a draft fakemon
	const getFakemon = vi.spyOn(provider, "getByReadKey")

	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	// when: it is added
	const addedResult = await fakemonStore.new(draft.data.species)

	const singleStore = await fakemonStore.get(addedResult.data.readKey)
	const storedValue = get(singleStore)
	storedValue.value.data.writeKey = addedResult.data.writeKey

	// then: we did not need to fetch it explicitly
	expect(storedValue.value).toEqualData(addedResult)
	expect(getFakemon).not.toHaveBeenCalled()
})

test("store remembers", async () => {
	// given: a fakemon in the db
	const getFakemon = vi.spyOn(provider, "getByReadKey")

	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	const eeveon = await provider.add(draft.data.species)

	// when: it is fetched
	const singleStore = await fakemonStore.get(eeveon.data.readKey)
	const storedValue = get(singleStore)
	storedValue.value.data.writeKey = eeveon.data.writeKey // getting does not have write key

	// then: we get it back
	expect(storedValue.value).toEqualData(eeveon)

	// when: we fetch it again
	const singleStoreAgain = await fakemonStore.get(eeveon.data.readKey)
	const storedValueAgain = get(singleStoreAgain)
	storedValueAgain.value.data.writeKey = eeveon.data.writeKey

	// then: we only fetched from the db once
	expect(storedValueAgain.value).toEqualData(eeveon)
	expect(getFakemon).toBeCalledTimes(1)
})

test("getting a fakemon puts it in the user's list", async () => {
	// given: a fakemon the user has never seen
	const eeveon = await provider.add(stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	}).data.species)

	// when: it is fetched
	await fakemonStore.get(eeveon.data.readKey)

	// then: it is in their keychain, without the write key they never had
	const user = await User.current()
	expect(user.keychains.fakemon.get(eeveon.data.readKey)).toEqual({
		readKey: eeveon.data.readKey,
	})
})

test("getting a fakemon the user can edit includes its write key", async () => {
	// given: the user has a fakemon with its write key
	const eeveon = await provider.add(stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	}).data.species)
	await userHasFakemonOnKeychain(eeveon)

	// when: it is fetched
	const singleStore = await fakemonStore.get(eeveon.data.readKey)

	// then: it can be edited
	const storedValue = get(singleStore)
	expect(storedValue.value.data.writeKey).toEqual(eeveon.data.writeKey)
	expect(storedValue.update).toBeDefined()
})

test("fakemon the user cannot edit use tags stored on this device", async () => {
	// given: a fakemon with tags on the server
	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Droideon",
		}).data,
		tags: TagList.empty(),
	})

	const added = await provider.add(draft.data.species)
	added.data.tags = TagList.add(added.data.tags, "eeveelution")
	await provider.update(added)

	// and: the user can't edit it, but has tagged it on this device
	TagsLocalStorage.set(added.data.readKey, TagList.from(["locally stored"]))

	// when: it is fetched
	const singleStore = await fakemonStore.get(added.data.readKey)

	// then: it has the tags from this device
	expect(get(singleStore).value.tags).toEqual(TagList.from(["locally stored"]))
})

test("fakemon has evolutions", async () => {
	// given: a fakemon in the db
	const stageOneDraft = stubFakemon({
		species: stubPokemonSpecies({
			name: "StageOne",
		}).data,
	})

	const stageTwoDraft = stubFakemon({
		species: stubPokemonSpecies({
			name: "StageTwo",
		}).data,
	})

	const stageOne = await provider.add(stageOneDraft.data.species)
	const stageTwo = await provider.add(stageTwoDraft.data.species)

	// and: we've never fetched these fakemon before
	const user = await User.current()
	await user.keychains.fakemon.remove(stageOne.data.readKey)
	await user.keychains.fakemon.remove(stageTwo.data.readKey)

	// and: they have an evolution between them
	const evoDraft = stubEvolution({
		from: stageOne.species.id.data,
		to: stageTwo.species.id.data,
	})
	await evoProvider.add(evoDraft.data, {
		from: stageOne.data.writeKey,
		to: stageTwo.data.writeKey,
	})

	// when: it is fetched
	const singleStore = await fakemonStore.get(stageOne.data.readKey)
	const storedValue = get(singleStore)
	storedValue.value.data.writeKey = stageOne.data.writeKey // getting does not have write key

	// then: we get it back
	expect(storedValue.value).toEqualData(stageOne)

	// and: we get the evolution too
	const allStore = await fakemonStore.all()
	const allValue = await waitForStore(allStore, (value) => value.length >= 2)

	const allIds = allValue.map((it) => it.species.id.data)
	expect(allIds).toContain(stageOne.species.id.data)
	expect(allIds).toContain(stageTwo.species.id.data)
})

test("updating an entry", async () => {
	// given: fakemon had been added
	const getFakemon = vi.spyOn(provider, "getByReadKey")

	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	const addedResult = await fakemonStore.new(draft.data.species)
	const singleStore = await fakemonStore.get(addedResult.data.readKey)
	const storedValue = get(singleStore)

	// when: updated
	const updatedFakemon = storedValue.value.copy({
		species: storedValue.value.species.copy({
			name: "Droideon",
		}).data,
	})
	await storedValue.update?.info(updatedFakemon, {})

	// then: new value is updated
	const singleStoreAfterUpdate = await fakemonStore.get(addedResult.data.readKey)
	const storedValueAfterUpdate = get(singleStoreAfterUpdate)

	expect(storedValueAfterUpdate.value.data.species.name).toEqual("Droideon")

	// and: never retrieved from the provider since it was added
	expect(getFakemon).not.toHaveBeenCalled()
})

test("updating with new media", async () => {
	// given: fakemon had been added
	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	const addedResult = await fakemonStore.new(draft.data.species)
	const singleStore = await fakemonStore.get(addedResult.data.readKey)
	const storedValue = get(singleStore)

	// when: updated
	const updatedFakemon = storedValue.value.copy({
		species: storedValue.value.species.copy({
			name: "Droideon",
		}).data,
	})
	await storedValue.update?.info(updatedFakemon, {
		media: new SpeciesMedia<ImageInputValue>({
			values: {
				normalPortrait: {
					type: "new",
					value: stubImageFile("img.png"),
					href: "",
				},
			},
		}),
	})

	// then: new value is updated
	const singleStoreAfterUpdate = await fakemonStore.get(addedResult.data.readKey)
	const storedValueAfterUpdate = get(singleStoreAfterUpdate)

	// O.O
	expect(storedValueAfterUpdate.value.species.media.data.values.normalPortrait?.name).toBeDefined()
})

test("listing fakemon", async () => {
	// given: some fakemon in the db
	const eeveonDraft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})
	const drakeonDraft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Drakeon",
		}).data,
	})
	const aereonDraft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Aereon",
		}).data,
	})

	const eeveon = await provider.add(eeveonDraft.data.species)
	const drakeon = await provider.add(drakeonDraft.data.species)
	const aereon = await provider.add(aereonDraft.data.species)
	await userHasFakemonOnKeychain(eeveon, drakeon, aereon)

	// when: we get the list
	const listStore = await fakemonStore.all()
	const listResult = await waitForStore(listStore, (value) => value.length >= 3)
	const resultNames = listResult.map((it) => it.data.species.name)
	
	// then: it contains all the fakemon, in alpha order
	expect(resultNames).toEqual(["Aereon", "Drakeon", "Eeveon"])
})

test("verifying access", async () => {
	// given: a fakemon in the db
	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	const eeveon = await provider.add(draft.data.species)
	const user = await User.current()
	await user.keychains.fakemon.remove(eeveon.data.readKey) // remove the write key

	// when: access is verified
	const singleStore = await fakemonStore.get(eeveon.data.readKey)
	const noMatch = await singleStore.verifyAccess("bad")
	expect(noMatch).toBe(false)

	const match = await singleStore.verifyAccess(eeveon.data.writeKey)
	expect(match).toBe(true)

	// then: write key is saved
	const storedValue = get(singleStore)
	expect(storedValue.value.data.writeKey).toEqual(eeveon.data.writeKey)
	expect(storedValue.update).toBeDefined()

	// and: it is remembered in the user's keychain
	expect(user.keychains.fakemon.get(eeveon.data.readKey)?.writeKey).toEqual(eeveon.data.writeKey)
})

test("removal", async () => {
	// given: a fakemon in the db
	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	const eeveon = await provider.add(draft.data.species)

	// when: it is removed
	const singleStore = await fakemonStore.get(eeveon.data.readKey)
	await singleStore.remove()

	// then: it is no longer in the list
	const listStore = await fakemonStore.all()
	const listValue = get(listStore)
	const keys = listValue.map((it) => it.data.readKey)
	expect(keys).not.toContain(eeveon.data.readKey)

	// then: it is no longer stored
	const user = await User.current()
	const fromStorage = user.keychains.fakemon.get(eeveon.data.readKey)
	expect(fromStorage).toBeUndefined()
})

test("listing leaves out fakemon that no longer exist", async () => {
	// given: the user has a fakemon, and a key for one that doesn't exist
	const drakeon = await provider.add(stubFakemon({
		species: stubPokemonSpecies({
			name: "Drakeon",
		}).data,
	}).data.species)

	const user = await User.current()
	await user.keychains.fakemon.add([{ readKey: "fake key" }])
	await userHasFakemonOnKeychain(drakeon)

	// when: we get the list
	const listStore = await fakemonStore.all()
	const listResult = await waitForStore(listStore, (value) => value.length >= 1)

	// then: only the real one is there
	expect(listResult.map((it) => it.data.species.name)).toEqual(["Drakeon"])
})

test("creating a fakemon remembers its keys", async () => {
	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	const created = await fakemonStore.new(draft.data.species)

	const user = await User.current()
	expect(user.keychains.fakemon.get(created.data.readKey)).toEqual({
		readKey: created.data.readKey,
		writeKey: created.data.writeKey,
	})
})

test("getting all tags", async () => {
	// given: a couple of fakemon in the db, some with tags
	const eeveon = await provider.add(stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	}).species.data)

	const drakeon = await provider.add(stubFakemon({
		species: stubPokemonSpecies({
			name: "Drakeon",
		}).data,
	}).species.data)

	const wyrmish = await provider.add(stubFakemon({
		species: stubPokemonSpecies({
			name: "Wyrmish",
		}).data,
	}).species.data)

	eeveon.data.tags = TagList.from(["eeveelution", "normal"])
	drakeon.data.tags = TagList.from(["eeveelution", "dragon"])
	wyrmish.data.tags = TagList.from(["bug", "dragon"])

	await provider.update(eeveon)
	await provider.update(drakeon)
	await provider.update(wyrmish)
	await userHasFakemonOnKeychain(eeveon, drakeon, wyrmish)

	// load then in
	get(await fakemonStore.all())

	// when: I get the tags
	const tagStore = fakemonStore.tags()
	const allTags = get(tagStore)

	// then it combines all of the tags together
	expect(TagList.equal(allTags, TagList.from([
		"eeveelution", "normal", "dragon", "bug",
	]))).toBe(true)
})

test("updating tags on fakemon you own", async () => {
	// given: fakemon had been added
	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	const addedResult = await fakemonStore.new(draft.data.species)
	const singleStore = await fakemonStore.get(addedResult.data.readKey)
	const storedValue = get(singleStore)

	// when: updated
	const updatedFakemon = storedValue.value.copy({
		tags: TagList.from(["eeveelution"]),
	})
	await storedValue.tags.update(updatedFakemon)

	// then: stored value updates
	const fromStorage = await provider.getByReadKey(addedResult.data.readKey)
	expect(TagList.equal(fromStorage.tags, TagList.from(["eeveelution"]))).toBe(true)
})

test("updating tags on fakemon you do not own", async () => {
	// given: fakemon had been added
	const draft = stubFakemon({
		species: stubPokemonSpecies({
			name: "Eeveon",
		}).data,
	})

	const addedResult = await fakemonStore.new(draft.data.species)
	const user = await User.current()
	await user.keychains.fakemon.remove(addedResult.data.readKey) // REMOVE WRITE KEY

	const singleStore = await fakemonStore.get(addedResult.data.readKey)
	const storedValue = get(singleStore)
	storedValue.value.data.writeKey = undefined

	// when: updated
	const updatedFakemon = storedValue.value.copy({
		tags: TagList.from(["eeveelution"]),
	})
	await storedValue.tags.update(updatedFakemon)

	// then: local value updates
	const fromStorage = TagsLocalStorage.get(addedResult.data.readKey)
	expect(TagList.equal(fromStorage, TagList.from(["eeveelution"]))).toBe(true)
})
