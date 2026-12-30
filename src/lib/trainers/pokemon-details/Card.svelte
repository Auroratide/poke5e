<script lang="ts">
	import { WithSpecies } from "$lib/poke5e/species"
	import { Card } from "$lib/ui/page"
	import { TypeTag } from "$lib/pokemon/types"
	import type { HeldItem, PokemonId, TrainerPokemon } from "$lib/trainers/types"
	import type { TrainerStore } from "../trainers"
	import { FeatureToggles } from "$lib/site/FeatureToggles"
	import Info from "./Info.svelte"
	import RequirePokemon from "./RequirePokemon.svelte"
	import TrainerPokemonActions from "./TrainerPokemonActions.svelte"
	import { Url } from "$lib/site/url"
	import { PageAction } from "../page-action"
	import type { LearnedMove } from "$lib/moves/learned"

	export let trainer: TrainerStore
	export let id: PokemonId

	$: canEdit = $trainer.update != null
	$: pokemon = $trainer.pokemon.find((it) => it.id === id)
	$: pokemonTags = $trainer.tags.getForPokemon()

	const onUpdateHealth = (e: CustomEvent<TrainerPokemon>) => {
		$trainer.update?.pokemon(e.detail, {
			optimistic: true,
		})
	}

	const onUpdatePp = (e: CustomEvent<LearnedMove>) => {
		$trainer.update?.move(e.detail, {
			optimistic: true,
		})
	}

	const onUpdateBond = (e: CustomEvent<TrainerPokemon>) => {
		$trainer.update?.pokemon(e.detail, {
			optimistic: true,
		})
	}

	const onSaveHeldItems = (items: HeldItem[]) => {
		const update = $trainer.update
		if (!update || !pokemon) throw new Error("Cannot add held items without trainer edit access.")

		return update.heldItems({
			...pokemon,
			items,
		})
	}

	const onUpdateTags = (e: CustomEvent<TrainerPokemon>) => {
		$trainer.tags.pokemon(e.detail)
	}
</script>

{#if pokemon}
	<RequirePokemon trainer={$trainer} {id}>
		<WithSpecies let:species ids={[pokemon?.pokemonId]}>
			<Card title={pokemon.nickname} dismissToHref="{Url.trainers($trainer.info.readKey, undefined, PageAction.fullList)}">
				<TypeTag slot="header-extra" type={pokemon.type.data} />
				<Info trainer={$trainer.info} {pokemon} {species} editable={canEdit} {pokemonTags} saveHeldItems={canEdit && FeatureToggles.InventoryManager.isActive() ? onSaveHeldItems : undefined} on:update-health={onUpdateHealth} on:update-pp={onUpdatePp} on:update-bond={onUpdateBond} on:update-tags={onUpdateTags} />
				{#if canEdit}
					<TrainerPokemonActions {trainer} {species} {pokemon} />
				{/if}
			</Card>
		</WithSpecies>
	</RequirePokemon>
{/if}