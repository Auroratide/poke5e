<script lang="ts">
	import { dev } from "$app/environment"
	import { Auth, DevUser, Session } from "$lib/account"
	import { FeatureToggles } from "$lib/site/FeatureToggles"
	import { Button } from "$lib/ui/elements"
	import { StaticPage } from "$lib/ui/layout"
</script>

<StaticPage title="Sign In">
	{#if FeatureToggles.Accounts.isActive() && dev}
		{#if $Session.loading}
			<p>loading</p>
		{:else if $Session.value != null}
			<p>signed in as {$Session.value.user.email}</p>
			<Button on:click={() => Auth.signOut()} variant="danger">Sign Out</Button>
		{:else}
			<Button on:click={() => Auth.signInAsDevUser(DevUser.Renibel)}>Sign in as Renibel</Button>
			<Button on:click={() => Auth.signInAsDevUser(DevUser.Iris)}>Sign in as Iris</Button>
		{/if}
	{:else}
		<p>Sign in is not available yet.</p>
	{/if}
</StaticPage>
