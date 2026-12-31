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
	import { SearchField } from "$lib/ui/forms"
	import { Markdown } from "$lib/ui/rendering"
	import { DragHandle, RemoveButton } from "$lib/ui/elements"
	import type { ReorderListChangeEventDetail } from "@auroratide/reorder-list/lib/events"
	import * as list from "$lib/utils/list"
	import { m } from "$lib/site/i18n"
	import { FeatureToggles } from "$lib/site/FeatureToggles"
	const dispatch = createEventDispatcher()

	export let items: TItem[]
	export let editable: boolean = false
	export let saveItems: ((items: TItem[]) => Promise<void>) | undefined = undefined

	let saving = false
	let search = ""

	$: searchableItems = items.flatMap((item) => {
		const details = getItemDetails(item, $allItems)
		return details == null ? [] : [{ item, details }]
	})
	const normalizeSearch = (value: string) =>
		value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase()

	$: filteredItems = searchableItems.filter(({ details }) =>
		normalizeSearch(details.name).includes(normalizeSearch(search)),
	)

	const onChangeQuantity = (item: HeldItem) => (e: CustomEvent<NumericChangeDetail>) => {
		dispatch("update", {
			id: item.id,
			quantity: e.detail.value,
		} as UpdateQuantityDetail)
	}

	const onReorder = (e: CustomEvent<ReorderListChangeEventDetail>) => {
		if (saving || e.detail.oldIndex === e.detail.newIndex || saveItems == null) return

		const visibleItems = filteredItems.map(({ item }) => item)
		const reorderedVisible = list.reorderOne(visibleItems, e.detail.oldIndex, e.detail.newIndex)
		const reorderedItems = [...items]
		filteredItems.forEach(({ item }, index) => {
			const originalIndex = items.findIndex((it) => it.id === item.id)
			reorderedItems[originalIndex] = reorderedVisible[index]
		})

		save(reorderedItems)
	}

	const onRemove = (item: TItem) => () => {
		if (saving) return
		save(items.filter((it) => it.id !== item.id))
	}

	const save = (newItems: TItem[]) => {
		if (saveItems == null) return

		saving = true
		saveItems(newItems).catch(() => {
			// The caller reports persistence errors.
		}).finally(() => {
			saving = false
		})
	}
</script>

{#if FeatureToggles.InventoryManager.isActive()}
	<SearchField id="inventory-search" label={m.searchItems()} landmarkLabel={m.searchItems()} placeholder={m.searchItems()} skewed={false} bind:value={search} matched={filteredItems.length} max={searchableItems.length} />
{/if}
{#if items.length === 0 && FeatureToggles.InventoryManager.isActive()}
	<p class="empty">{m.inventoryIsEmpty()}</p>
{:else if saveItems != null}
	<reorder-list class="inventory-list items-list" on:commit={onReorder}>
		{#each filteredItems as { item, details } (item.id)}
				<reorder-item class="inventory-item" class:saving>
					<li class:imaged={details.media.sprite != null} style:--img="url('{details.media.sprite}')">
						<div class="item-title-line">
							<strong>{details.name}</strong>
							{#if details.quantity != null}
								<span class="editable-quantity">
									<label for="quantity-{details.id}" aria-label="Quantity">&times;</label>
									{#if editable}
										<NumericResourceField id="quantity-{details.id}" value={details.quantity} on:change={onChangeQuantity(item)} />
									{:else}
										<span>{details.quantity}</span>
									{/if}
								</span>
							{/if}
							<span class="remove-button-container">
								<RemoveButton label={details.name} disabled={saving} onremove={onRemove(item)} />
							</span>
						</div>
						<div class="description"><Markdown inline value={details.description ?? ""} /></div>
					</li>
					<DragHandle inert={saving} />
				</reorder-item>
		{/each}
	</reorder-list>
{:else}
<ul class:items-list={FeatureToggles.InventoryManager.isActive()}>
	{#each filteredItems as { item, details } (item.id)}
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
	{/each}
</ul>
{/if}

<style>
	.items-list {
		margin-block-start: 0.5em;
	}

	.empty {
		font-size: var(--font-sz-venus);
		font-style: italic;
		margin-block: 1.5em;
		text-align: center;
	}

	ul, .inventory-list {
		font-size: var(--font-sz-venus);
		padding: 0 0 0 1.625em;
		list-style: none;
	}

	ul li, .inventory-item li {
		margin-block-end: 0.75em;
		position: relative;
	}

	.items-list li {
		line-height: 1.5;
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
		inset-block-start: calc((1lh - 1.5em) / 2);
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

	.item-title-line {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25em;
	}

	.remove-button-container {
		block-size: 1.625em;
		padding-inline: 0.25em;
	}
</style>
