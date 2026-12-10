<script lang="ts" context="module">
	export type UpdateDetail = {
		money: number,
	}
</script>

<script lang="ts">
	import { createEventDispatcher } from "svelte"
	import {
		NumericResourceField,
		type NumericChangeDetail,
	} from "$lib/ui/forms"
	import { formatMoney } from "$lib/pokemon/money"
	import InventoryList, { type UpdateQuantityDetail } from "../info/InventoryList.svelte"
	import type { InventoryItem } from "../types"
	import { error } from "$lib/site/errors"
	import { m } from "$lib/site/i18n"
	import { InventoryEditor } from "$lib/items"
	import { Button } from "$lib/ui/elements"
	import { ActionArea } from "$lib/ui/forms"

	const dispatch = createEventDispatcher()

	export let money: number
	export let inventory: InventoryItem[]
	export let editable: boolean
	export let saveInventory: ((inventory: InventoryItem[]) => Promise<void>) | undefined = undefined

	let showItemEditor = false
	let itemsToAdd: InventoryItem[] = []
	let savingItems = false

	const addStandardItem = (id: string): InventoryItem => ({
		id,
		type: "standard",
		itemId: "poke-ball",
		quantity: 1,
	})

	const addCustomItem = (id: string): InventoryItem => ({
		id,
		type: "custom",
		name: "",
		description: "",
		quantity: 1,
	})

	const beginAddingItems = () => {
		itemsToAdd = []
		showItemEditor = true
	}

	const cancelAddingItems = () => {
		itemsToAdd = []
		showItemEditor = false
	}

	const saveNewItems = () => {
		if (itemsToAdd.length === 0 || saveInventory == null) return

		savingItems = true
		saveInventory([...inventory, ...itemsToAdd]).then(() => {
			cancelAddingItems()
		}).catch(() => {
			// The trainer updater reports persistence errors; keep the draft available for retry.
		}).finally(() => {
			savingItems = false
		})
	}

	const onChangeMoney = (e: CustomEvent<NumericChangeDetail>) => {
		dispatch("update", {
			money: e.detail.value,
		} as UpdateDetail)
	}

	const onChangeQuantity = (e: CustomEvent<UpdateQuantityDetail>) => {
		const originalItem = inventory.find((it) => it.id === e.detail.id)
		if (originalItem == null) {
			error.show("InventoryInfo.onChangeQuantity", new Error("Could not update item quantity. It seems to be missing?"))
			return
		}

		const newItem = {
			...originalItem,
			quantity: e.detail.quantity,
		}

		dispatch("update-item", newItem)
	}
</script>

<h2>{m.inventory()}</h2>
<p class="row" style:gap="0.5em">
	<label for="current-money">{m.money()}:</label>
	<span style:flex="1">
		{#if editable}
			<span class="row" style:gap="0.25em">
				<span>₽</span>
				<span style:flex="1" style:--input-min-width="100%">
					<NumericResourceField id="current-money" value={money} on:change={onChangeMoney} />
				</span>
			</span>
		{:else}
			{formatMoney(money)}
		{/if}
	</span>
</p>
<InventoryList items={inventory} {editable} on:update={onChangeQuantity} />
{#if editable && saveInventory != null}
	{#if showItemEditor}
		<div class="item-editor">
			<InventoryEditor bind:values={itemsToAdd} disabled={savingItems} newStandardItem={addStandardItem} newCustomItem={addCustomItem} groupOrder={["pokeball", "medicine", "berry", "held item", "evolution"]} />
			<ActionArea>
				<Button on:click={cancelAddingItems} variant="subtle" disabled={savingItems}>{m.cancel()}</Button>
				<Button on:click={saveNewItems} disabled={savingItems || itemsToAdd.length === 0}>{m.finish()}</Button>
			</ActionArea>
		</div>
	{:else}
		<Button on:click={beginAddingItems}>+ {m.addItem()}</Button>
	{/if}
{/if}

<style>
	label { font-weight: bold; }
	.row { display: flex; }
	.item-editor { margin-block-start: 1em; }
</style>
