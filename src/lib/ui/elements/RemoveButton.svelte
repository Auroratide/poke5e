<script lang="ts">
	import { tick } from "svelte"
	import { m } from "$lib/site/i18n"
	import Button from "./Button.svelte"

	let {
		label,
		disabled = false,
		onremove,
	}: {
		label: string,
		disabled?: boolean,
		onremove: () => void,
	} = $props()

	const DOUBLE_CLICK_GUARD_MS = 400

	let elem: HTMLElement
	let confirming = $state(false)
	let openedAt = 0

	const focusLastButton = () => tick().then(() => {
		elem?.querySelector<HTMLElement>("button:last-of-type")?.focus()
	})

	const open = () => {
		confirming = true
		openedAt = performance.now()
		focusLastButton()
	}

	const cancel = () => {
		confirming = false
		focusLastButton()
	}

	const remove = () => {
		if (performance.now() - openedAt < DOUBLE_CLICK_GUARD_MS) return
		onremove()
	}
</script>

<span bind:this={elem} class="remove-button" role="group" aria-label="{m.remove()}: {label}">
	{#if confirming}
		<Button variant="danger" on:click={remove} {disabled}>{m.remove()}</Button>
		<Button variant="subtle" on:click={cancel} {disabled}>{m.cancel()}</Button>
	{:else}
		<button type="button" class="x" onclick={open} {disabled} aria-label="{m.remove()}: {label}" title={m.remove()}>
			<span aria-hidden="true">&times;</span>
		</button>
	{/if}
</span>

<style>
	.remove-button {
		display: inline-flex;
		align-items: center;
		gap: 0.25em;
		vertical-align: middle;
		margin-block: -0.25em;
	}

	.remove-button :global(.button) {
		font-size: var(--font-sz-venus);
	}

	.remove-button :global(.button::before) {
		display: none;
	}

	.remove-button :global(.button:hover:not(:disabled)) {
		filter: brightness(0.85);
	}

	.x {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		inline-size: 1.625em;
		block-size: 1.625em;
		padding: 0;
		border: none;
		background: none;
		color: inherit;
		cursor: pointer;
	}

	.x span {
		display: flex;
		align-items: center;
		justify-content: center;
		inline-size: 100%;
		block-size: 100%;
		border-radius: 0.5em;
		line-height: 1;
		font-weight: bold;
		background: var(--skin-input-bg);
		color: var(--skin-content-text);
	}

	.x:hover span, .x:focus-visible span {
		background: var(--skin-danger-bg);
		color: var(--skin-bg-text);
	}

	.x:disabled {
		cursor: not-allowed;
		opacity: 0.5;
	}
</style>
