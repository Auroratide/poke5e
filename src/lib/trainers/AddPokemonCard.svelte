<script lang="ts">
	import {Card} from "$lib/ui/page"
	import {Button} from "$lib/ui/elements"
	import type {TrainerStore} from "./trainers"
	import {goto} from "$app/navigation"
	import {Title} from "$lib/ui/layout"
	import {PokemonSpecies, SpeciesField} from "$lib/poke5e/species"
	import {SearchFakemonById, type SearchFakemonByIdDetail} from "$lib/fakemon/search"
	import type {Fakemon} from "$lib/fakemon"
	import type {Readable} from "svelte/store"
	import {Url} from "$lib/site/url"
	import SearchByTransferCode from "./pokemon-transfer/SearchByTransferCode.svelte"
	import type {TransferCode} from "./pokemon-transfer"
	import {ActionArea} from "$lib/ui/forms"
	import {m} from "$lib/site/i18n"
	import {Level} from "$lib/dnd/level"
	import {LearnedMove} from "$lib/moves/learned"
	import {MovesetGenerator} from "$lib/moves/MovesetGenerator"
	import {MovesStore} from "$lib/moves/store"

	export let trainer: TrainerStore
	export let allSpecies: Readable<PokemonSpecies[]>
	$: canAdd = $trainer.update != null
	$: readKey = $trainer.info.readKey

	let saving = false
	const onSelect = (p: PokemonSpecies) => async () => {
		const update = $trainer.update
		if (!update) return

		saving = true
		try {
			const pokemon = await update.addToTeam(p)
			if (addMoves) {

				const moves = MovesetGenerator.chooseMoves(p.moves, new Level(p.minLevel))
					.map((moveId) => LearnedMove.create({
						id: "",
						moveId,
						pp: $MovesStore.result?.find((move) => move.id === moveId)?.pp ?? 5,
					}))

				await update.moveset({...pokemon, moves})
			}
			goto(Url.trainers(readKey, pokemon.id))
		} catch {
			saving = false
		}
	}

	let fakemon: Fakemon
	const onFakemonSearch = (e: CustomEvent<SearchFakemonByIdDetail>) => {
		fakemon = e.detail.value
	}

	let transferError: string | undefined = undefined
	const onTransferSubmit = (code: TransferCode) => {
		saving = true
		transferError = undefined
		$trainer.update?.acceptTransfer(code).then((pokemon) => {
			goto(Url.trainers(readKey, pokemon.id))
		}).catch(() => {
			saving = false
			transferError = "Could not find pokemon by transfer code"
		})
	}

	let addMoves: boolean = true
</script>

<Title value="Add Pokemon"/>
<Card title="Add to {$trainer.info.name}'s team">
	{#if canAdd}
		<section>
			<p>Start typing the pokemon's species, then select from the provided list.</p>
			<div class="font-lg">
				<SpeciesField label="Species" value="" name="species" allSpecies={$allSpecies} disabled={saving}
				              on:change={(e) => onSelect(e.detail.species)()} explicitSubmit required/>
			</div>
		</section>
		<section>
			<h2>Fakémon ID</h2>
			<p>Or you can add a <a href="{Url.fakemon()}">Fakémon</a> by its ID.</p>
			<SearchFakemonById on:found={onFakemonSearch}/>
			<div class="min-height">
				{#if fakemon != null}
					<p class="font-lg">
						<Button on:click={onSelect(fakemon.species)}>{fakemon.species.data.name}</Button>
					</p>
				{/if}
			</div>
		</section>
		<section>
			<h2>Automatically add moves?</h2>
			<p>When adding a pokemon, you can choose to automatically add moves based on the pokemon's level and
				learnset.</p>
			<div class="checkbox-field">
				<input value={addMoves} bind:checked={addMoves} defaultChecked={addMoves} type="checkbox" name="add-moves" disabled={saving}/>
				<label for="add-moves" class="cap">Add moves automatically</label>
			</div>
		</section>
		<section>
			<h2>Transfer Code</h2>
			<p>Or, you can accept a pokemon from another trainer using a Transfer Code.</p>
			<SearchByTransferCode onsubmit={onTransferSubmit} error={transferError} searching={saving}/>
			<div class="min-height"></div>
		</section>
	{:else}
		<section>
			<p>You do not have permission to add pokemon to this trainer.</p>
		</section>
	{/if}
	<ActionArea>
		<Button href={Url.trainers($trainer.info.readKey)} variant="subtle">{m.back()}</Button>
	</ActionArea>
</Card>

<style>
	.font-lg {
		font-size: var(--font-sz-neptune);
	}

	.min-height {
		min-block-size: 3em;
	}
	.checkbox-field {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 0.5em;
	}

	input {
		--w: 0.5em;
		--h: 0.2em;
		--r2: 1.4142;
		--x0: 0.5em;
		--y0: 0.667em;
		--dur: 0.05s;

		font-size: 1em;
		appearance: none;
		inline-size: 1.125em;
		block-size: 1.125em;
		vertical-align: middle;
		position: relative;
		background: var(--skin-input-bg);
		transition: background-color calc(2 * var(--dur)) ease-in-out;
	}

	input:disabled { opacity: 0.5; }

	input::before,
	input::after {
		content: "";
		position: absolute;
		inset: 0;
		display: block;
		background: var(--skin-bg-text);
		width: var(--w);
		height: var(--h);
		transform-origin: center left;
		transition: transform var(--dur)
	}

	input::before {
		--translation: calc((var(--w) - var(--h) / 2) / 1.4142);
		transform:
			translate(calc(var(--x0) - var(--translation)), calc(var(--y0) - var(--translation)))
			rotate(45deg)
			scaleX(0);
		transition-timing-function: ease-in;
		transition-delay: var(--dur);
	}

	input::after {
		--translation: calc(var(--h) / 2.8284);
		transform:
			translate(calc(var(--x0) - var(--translation)), calc(var(--y0) + var(--translation)))
			rotate(-45deg)
			scaleX(0);
		transition-timing-function: ease-out;
		transition-delay: 0s;
	}

	input:checked {
		background: var(--skin-bg);
	} input:checked + label {
		  font-weight: bold;
		  letter-spacing: -0.04em;
	  }

	input:checked::before {
		transition-delay: 0s;
		transform:
			translate(calc(var(--x0) - var(--translation)), calc(var(--y0) - var(--translation)))
			rotate(45deg)
			scaleX(1);
	}

	input:checked::after {
		transition-delay: var(--dur);
		transform:
			translate(calc(var(--x0) - var(--translation)), calc(var(--y0) + var(--translation)))
			rotate(-45deg)
			scaleX(1.5);
	}
</style>