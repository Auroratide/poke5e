<script lang="ts" generics="TItem extends HeldItem">
	import { m } from "$lib/site/i18n"
	import { ActionArea, focusInputField } from "$lib/ui/forms"
	import { Button } from "$lib/ui/elements"
	import type { HeldItem } from "$lib/trainers/types"
	import type { ItemType } from "./Item"
	import ItemEditor, { getItemFieldName } from "./ItemEditor.svelte"

	export let items: TItem[]
	export let saveItems: (items: TItem[]) => Promise<void>
	export let newStandardItem: (id: string) => TItem
	export let newCustomItem: (id: string) => TItem
	export let groupOrder: ItemType[] = []

	const NEW_ITEM_ID = "-1001"

	let itemToAdd: TItem | undefined = undefined
	let saving = false

	$: canConfirm = itemToAdd != null && !saving
		&& (itemToAdd.type !== "custom" || itemToAdd.name.trim().length > 0)

	const startAdding = (newItem: (id: string) => TItem) => () => {
		itemToAdd = newItem(NEW_ITEM_ID)
		focusInputField(getItemFieldName(NEW_ITEM_ID))
	}

	const cancel = () => {
		itemToAdd = undefined
	}

	const confirm = () => {
		if (itemToAdd == null || !canConfirm) return

		saving = true
		saveItems([...items, itemToAdd]).then(() => {
			itemToAdd = undefined
		}).catch(() => {
			// The caller reports persistence errors; keep the draft available for retry.
		}).finally(() => {
			saving = false
		})
	}
</script>

<div class="inventory-adder">
	{#if itemToAdd != null}
		<form class="item-adder" on:submit|preventDefault={confirm}>
			<ItemEditor bind:value={itemToAdd} disabled={saving} {groupOrder} removable={false} />
			<ActionArea>
				<Button on:click={cancel} variant="subtle" disabled={saving}>{m.cancel()}</Button>
				<Button type="submit" disabled={!canConfirm}>{m.confirm()}</Button>
			</ActionArea>
		</form>
	{:else}
		<ActionArea>
			<Button on:click={startAdding(newStandardItem)}>+ {m.addItem()}</Button>
			<Button on:click={startAdding(newCustomItem)}>+ {m.addCustomItem()}</Button>
		</ActionArea>
	{/if}
</div>

<style>
	.inventory-adder {
		margin-block-end: 2em;
	}

	.item-adder {
		display: flex;
		flex-direction: column;
		gap: 1em;
		margin-block-start: 1em;
	}
</style>
