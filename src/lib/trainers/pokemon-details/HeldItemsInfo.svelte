<script lang="ts">
	import type { HeldItem, TrainerPokemon } from "../types"
	import InventoryList from "../info/InventoryList.svelte"
	import { InventoryAdder } from "$lib/items"

	export let pokemon: TrainerPokemon
	export let editable: boolean = false
	export let saveItems: ((items: HeldItem[]) => Promise<void>) | undefined = undefined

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

</script>

{#if pokemon.items.length > 0 || editable && saveItems != null}
	<h3>Held {#if pokemon.items.length === 1}Item{:else}Items{/if}</h3>
	<InventoryList items={pokemon.items} saveOrder={editable ? saveItems : undefined} />
	{#if editable && saveItems != null}
		<InventoryAdder items={pokemon.items} saveItems={saveItems} newStandardItem={addStandardItem} newCustomItem={addCustomItem} groupOrder={["berry", "held item", "evolution", "medicine", "pokeball"]} />
	{/if}
{/if}
