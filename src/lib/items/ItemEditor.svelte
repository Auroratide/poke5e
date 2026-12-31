<script lang="ts" context="module">
	export const getItemFieldName = (id: string) => `item-id-${id}`
</script>

<script lang="ts" generics="TItem extends HeldItem">
	import { MarkdownField, SelectField, TextField, Removable, Divider } from "$lib/ui/forms"
	import type { HeldItem } from "$lib/trainers/types"
	import { ItemStore } from "./store"
	import { Item, type ItemType } from "./Item"
	import { m } from "$lib/site/i18n"

	export let value: TItem
	export let groupOrder: ItemType[] = []
	export let disabled: boolean = false
	export let removable: boolean = true

	$: itemGroups = Item.groupByType($ItemStore ?? [], groupOrder)
	$: itemOptions = itemGroups.map((group => ({
		name: group.name,
		values: group.items.map((item) => ({
			name: item.name,
			value: item.id,
		})),
	})))

	$: itemFieldName = getItemFieldName(value.id)
</script>

{#snippet mainField()}
	{#if value.type === "standard"}
		<SelectField label="Item" name="{itemFieldName}" bind:value={value.itemId} options={itemOptions} {disabled} />
	{:else}
		<TextField label={m.name()} name="{itemFieldName}" bind:value={value.name} {disabled} />
	{/if}
{/snippet}

{#if removable}
	<Removable on:remove>
		{@render mainField()}
	</Removable>
{:else}
	{@render mainField()}
{/if}
{#if value.type === "custom"}
	<MarkdownField label="Item Description" name="item-description-{value.id}" bind:value={value.description} {disabled} />
{/if}
{#if removable}
	<Divider />
{/if}
