<script lang="ts" generics="TItem extends HeldItem">
	import { m } from "$lib/site/i18n"
	import { ActionArea } from "$lib/ui/forms"
	import { Button } from "$lib/ui/elements"
	import type { HeldItem } from "$lib/trainers/types"
	import type { ItemType } from "./Item"
	import InventoryEditor from "./InventoryEditor.svelte"

	export let items: TItem[]
	export let saveItems: (items: TItem[]) => Promise<void>
	export let newStandardItem: (id: string) => TItem
	export let newCustomItem: (id: string) => TItem
	export let groupOrder: ItemType[] = []

	let showItemEditor = false
	let itemsToAdd: TItem[] = []
	let savingItems = false

	const cancelAddingItems = () => {
		itemsToAdd = []
		showItemEditor = false
	}

	const saveNewItems = () => {
		if (itemsToAdd.length === 0) return

		savingItems = true
		saveItems([...items, ...itemsToAdd]).then(() => {
			cancelAddingItems()
		}).catch(() => {
			// The caller reports persistence errors; keep the draft available for retry.
		}).finally(() => {
			savingItems = false
		})
	}
</script>

{#if showItemEditor}
	<div class="item-editor">
		<InventoryEditor bind:values={itemsToAdd} disabled={savingItems} {newStandardItem} {newCustomItem} {groupOrder} />
		<ActionArea>
			<Button on:click={cancelAddingItems} variant="subtle" disabled={savingItems}>{m.cancel()}</Button>
			<Button on:click={saveNewItems} disabled={savingItems || itemsToAdd.length === 0}>{m.finish()}</Button>
		</ActionArea>
	</div>
{:else}
	<Button on:click={() => showItemEditor = true}>+ {m.addItem()}</Button>
{/if}

<style>
	.item-editor { margin-block-start: 1em; }
</style>
