<script lang="ts">
	import { Container, StaticPage } from "$lib/ui/layout"
	import { Title } from "$lib/ui/layout"
	import { Url } from "$lib/site/url"
	import { MilestonePhases } from "./milestones"
</script>

<Title value="Roadmap" />
<StaticPage title="Roadmap" subtitle="What's planned for Pokémon 5e!" containersize="full">
	<Container half>
		<p class="text-center">Each bubble is a <dfn>milestone</dfn>. If you are curious, milestones are defined on <a href="{Url.external.milestones()}">Github</a>, or you can click a bubble to learn more about it.</p>
	</Container>
	<section class="roadmap">
		<div class="phases">
			{#each MilestonePhases as phase (phase.name)}
				<div class="phase">
					<h2>{phase.name}</h2>
					<ul>
						{#each phase.items as item (item.githubId)}
							<li><a class="card {item.kind}" href="{Url.external.milestone(item.githubId)}">
								<p class="kind">{item.kind} Update</p>
								<p class="name">{item.name}</p>
							</a></li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>
</StaticPage>

<style>
	.roadmap {
		margin-block-start: 3em;
		margin-block-end: 2em;
	}

	.phases {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(12em, 100%), 1fr));
		align-items: start;
		gap: 1.5em 1em;
		margin-block-end: 1.5em;
	}

	.phase h2 {
		text-align: center;
		font-size: var(--font-sz-neptune);
	}

	.phase ul {
		display: flex;
		flex-direction: column;
		gap: 1em;
		list-style: none;
		margin: 0;
		padding: 1em;
		border: 0.125em dashed currentColor;
		border-radius: 1em;
	}

	.card {
		display: block;
		overflow: hidden;
		border-radius: 1em;
		background: var(--skin-bg);
		color: var(--skin-bg-text);
		box-shadow: var(--elev-cumulus);
		text-align: center;
		text-decoration: none;
	}

	.card p {
		margin: 0;
		line-height: 1.2;
	}

	.card .kind {
		padding: 0.375em 0.75em;
		background: var(--kind-color);
		font-size: var(--font-sz-venus);
		font-weight: bold;
		text-transform: capitalize;
	}

	.card .name {
		padding: 0.75em;
	}

	.site { --kind-color: var(--skin-contest-clever); }
	.rules { --kind-color: var(--skin-contest-beauty); }

	.card:hover .name, .card:focus .name {
		text-decoration: underline;
	}

	.card:focus-visible {
		outline: 0.1875em solid var(--skin-focus);
		outline-offset: 0.125em;
	}

	.text-center { text-align: center; }
</style>
