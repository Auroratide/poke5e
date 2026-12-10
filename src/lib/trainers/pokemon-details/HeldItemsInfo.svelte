<script lang="ts">
	import type { HeldItem, TrainerPokemon } from "../types"
	import InventoryList from "../info/InventoryList.svelte"
	import { InventoryEditor } from "$lib/items"
	import { Button } from "$lib/ui/elements"
	import { ActionArea } from "$lib/ui/forms"
	import { m } from "$lib/site/i18n"

	export let pokemon: TrainerPokemon
	export let editable: boolean = false
	export let saveItems: ((items: HeldItem[]) => Promise<void>) | undefined = undefined

	let showItemEditor = false
	let itemsToAdd: HeldItem[] = []
	let savingItems = false

	const addStandardItem = (id: string): HeldItem => ({
		id,
		type: "standard",
		itemId: "lum-berry",
	})

	const addCustomItem = (id: string): HeldItem => ({
		id,
		type: "custom",
		name: "",
		description: "",
	})

	const cancelAddingItems = () => {
		itemsToAdd = []
		showItemEditor = false
	}

	const saveNewItems = () => {
		if (itemsToAdd.length === 0 || saveItems == null) return

		savingItems = true
		saveItems([...pokemon.items, ...itemsToAdd]).then(() => {
			cancelAddingItems()
		}).catch(() => {
			// The trainer updater reports persistence errors; keep the draft available for retry.
		}).finally(() => {
			savingItems = false
		})
	}
</script>

{#if pokemon.items.length > 0 || editable && saveItems != null}
	<h3>Held {#if pokemon.items.length === 1}Item{:else}Items{/if}</h3>
	<InventoryList items={pokemon.items} />
	{#if editable && saveItems != null}
		{#if showItemEditor}
			<div class="item-editor">
				<InventoryEditor bind:values={itemsToAdd} disabled={savingItems} newStandardItem={addStandardItem} newCustomItem={addCustomItem} groupOrder={["berry", "held item", "evolution", "medicine", "pokeball"]} />
				<ActionArea>
					<Button on:click={cancelAddingItems} variant="subtle" disabled={savingItems}>{m.cancel()}</Button>
					<Button on:click={saveNewItems} disabled={savingItems || itemsToAdd.length === 0}>{m.finish()}</Button>
				</ActionArea>
			</div>
		{:else}
			<Button on:click={() => showItemEditor = true}>+ {m.addItem()}</Button>
		{/if}
	{/if}
{/if}

<style>
	.item-editor { margin-block-start: 1em; }
</style>
