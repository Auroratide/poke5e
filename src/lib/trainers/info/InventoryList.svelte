<script lang="ts" context="module">
	export type UpdateQuantityDetail = {
		id: string,
		quantity: number,
	}
</script>

<script lang="ts" generics="TItem extends HeldItem & MaybeQuantity">
	import { createEventDispatcher } from "svelte"
	import { getItemDetails } from "$lib/pokemon/held-items"
	import type { HeldItem, MaybeQuantity } from "../types"
	import { ItemStore as allItems } from "$lib/items/store"
	import {
		NumericResourceField,
		type NumericChangeDetail,
	} from "$lib/ui/forms"
	import { Markdown } from "$lib/ui/rendering"
	import { DragHandle } from "$lib/ui/elements"
	import type { ReorderListChangeEventDetail } from "@auroratide/reorder-list/lib/events"
	import * as list from "$lib/utils/list"
	const dispatch = createEventDispatcher()

	export let items: TItem[]
	export let editable: boolean = false
	export let saveOrder: ((items: TItem[]) => Promise<void>) | undefined = undefined

	let savingOrder = false

	const onChangeQuantity = (item: HeldItem) => (e: CustomEvent<NumericChangeDetail>) => {
		dispatch("update", {
			id: item.id,
			quantity: e.detail.value,
		} as UpdateQuantityDetail)
	}

	const onReorder = (e: CustomEvent<ReorderListChangeEventDetail>) => {
		if (savingOrder || e.detail.oldIndex === e.detail.newIndex || saveOrder == null) return

		const visibleItems = items.filter((item) => getItemDetails(item, $allItems) != null)
		const reorderedVisible = list.reorderOne(visibleItems, e.detail.oldIndex, e.detail.newIndex)
		let nextVisibleIndex = 0
		const reorderedItems = items.map((item) => getItemDetails(item, $allItems) != null
			? reorderedVisible[nextVisibleIndex++]
			: item,
		)

		savingOrder = true
		saveOrder(reorderedItems).finally(() => {
			savingOrder = false
		})
	}
</script>

{#if saveOrder != null}
	<reorder-list class="inventory-list" on:commit={onReorder}>
		{#each items as item (item.id)}
			{@const details = getItemDetails(item, $allItems)}
			{#if details != null}
				<reorder-item class="inventory-item" class:saving={savingOrder}>
					<li class:imaged={details.media.sprite != null} style:--img="url('{details.media.sprite}')">
						{#if details.quantity != null}
							<div>
								<strong>{details.name}</strong>
								<span class="editable-quantity">
									<label for="quantity-{details.id}" aria-label="Quantity">&times;</label>
									{#if editable}
										<NumericResourceField id="quantity-{details.id}" value={details.quantity} on:change={onChangeQuantity(item)} />
									{:else}
										<span>{details.quantity}</span>
									{/if}
								</span>
								<div class="description"><Markdown inline value={details.description ?? ""} /></div>
							</div>
						{:else}
							<span class="description"><strong>{details.name}</strong>: <Markdown inline value={details.description ?? ""} /></span>
						{/if}
					</li>
					<DragHandle inert={savingOrder} />
				</reorder-item>
			{/if}
		{/each}
	</reorder-list>
{:else}
<ul>
	{#each items as item (item.id)}
		{@const details = getItemDetails(item, $allItems)}
		{#if details != null}
			<li class:imaged={details.media.sprite != null} style:--img="url('{details.media.sprite}')">
				{#if details.quantity != null}
					<div>
						<strong>{details.name}</strong>
						<span class="editable-quantity">
							<label for="quantity-{details.id}" aria-label="Quantity">&times;</label>
							{#if editable}
								<NumericResourceField id="quantity-{details.id}" value={details.quantity} on:change={onChangeQuantity(details)} />
							{:else}
								<span>{details.quantity}</span>
							{/if}
						</span>
						<div class="description"><Markdown inline value={details.description ?? ""} /></div>
					</div>
				{:else}
					<span class="description"><strong>{details.name}</strong>: <Markdown inline value={details.description ?? ""} /></span>
				{/if}
			</li>
		{/if}
	{/each}
</ul>
{/if}

<style>
	ul, .inventory-list {
		font-size: var(--font-sz-venus);
		padding: 0 0 0 1.625em;
		list-style: none;
	}

	ul li, .inventory-item li {
		margin-block-end: 0.75em;
		position: relative;
	}

	.inventory-item {
		display: flex;
		align-items: center;
	}

	.inventory-item li {
		flex: 1;
	}

	.inventory-item.saving {
		opacity: 0.5;
	}

	.imaged::before {
		content: "";
		position: absolute;
		display: block;
		inset-block-start: -0.1875em;
		inset-inline-start: -1.625em;
		image-rendering: pixelated;
		background-image: var(--img);
		inline-size: 1.5em;
		block-size: 1.5em;
		background-size: contain;
	}

	.editable-quantity {
		--input-min-width: 3ch;
	}
</style>
