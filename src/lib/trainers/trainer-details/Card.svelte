<script lang="ts">
	import Info from "./Info.svelte"
	import { Card } from "$lib/ui/page"
	import { Button } from "$lib/ui/elements"
	import { ActionArea } from "$lib/ui/forms"
	import type { TrainerStore } from "../trainers"
	import { Url } from "$lib/site/url"
	import { PageAction } from "../page-action"
	import { Title } from "$lib/ui/layout"
	import { Level } from "$lib/ui/elements"
	import type { InventoryItem, TrainerInfo } from "../types"
	import { m } from "$lib/site/i18n"
	import { FeatureToggles } from "$lib/site/FeatureToggles"

	export let trainer: TrainerStore
	$: canEdit = $trainer.update != null

	const onUpdate = (e: CustomEvent<TrainerInfo>) => {
		$trainer.update?.info(e.detail, {
			optimistic: true,
		})
	}

	const onUpdateItem = (e: CustomEvent<InventoryItem>) => {
		$trainer.update?.inventoryItem(e.detail, {
			optimistic: true,
		})
	}

	const onSaveInventory = (inventory: InventoryItem[]) => {
		const update = $trainer.update
		if (!update) throw new Error("Cannot add inventory items without trainer edit access.")

		return update.inventory({
			...$trainer.info,
			inventory,
		})
	}

	const onUpdateTags = (e: CustomEvent<TrainerInfo>) => {
		$trainer.tags.trainer(e.detail)
	}
</script>

<Title value="{$trainer.info.name}" />
<Card title={$trainer.info.name} dismissToHref="{Url.trainers($trainer.info.readKey, undefined, PageAction.fullList)}">
	<div slot="header-extra" style:padding-inline-end="0.5em">
		<Level value={$trainer.info.level.data} />
	</div>
	<Info trainer={$trainer.info} editable={canEdit} saveInventory={canEdit && FeatureToggles.InventoryManager.isActive() ? onSaveInventory : undefined} on:update={onUpdate} on:update-item={onUpdateItem} on:update-tags={onUpdateTags} />
	<ActionArea>
		<Button href="{Url.trainers($trainer.info.readKey, undefined, PageAction.removeTrainer)}" variant="danger">{m.remove()}</Button>
		{#if $trainer.info.level.isBelowMax() && $trainer.update}
			<Button href="{Url.trainers($trainer.info.readKey, undefined, PageAction.levelUp)}" variant="subtle">{m.levelUp()}</Button>
		{/if}
		<Button href="{Url.trainers($trainer.info.readKey, undefined, PageAction.accessKey)}" variant="subtle">
			{#if $trainer.update}
				{m.transfer()}
			{:else}
				{m.accessKey()}
			{/if}
		</Button>
		{#if $trainer.update}
			<Button href="{Url.trainers($trainer.info.readKey, undefined, PageAction.restTrainer)}" variant="success">{m.rest()}</Button>
			<Button href="{Url.trainers($trainer.info.readKey, undefined, PageAction.editTrainer)}">{m.edit()}</Button>
		{/if}
	</ActionArea>
</Card>
