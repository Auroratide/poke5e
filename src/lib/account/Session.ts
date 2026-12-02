import { browser } from "$app/environment"
import { supabase } from "$lib/supabase"
import type { AuthSession } from "@supabase/supabase-js"
import { readable } from "svelte/store"

export type Session = {
	loading: boolean,
	value: AuthSession | undefined,
}

export const Session = readable<Session>({
	loading: true,
	value: undefined,
}, (set) => {
	if (!browser) return

	const { data } = supabase.auth.onAuthStateChange((event, session) => {
		set({
			loading: false,
			value: session,
		})
	})

	return () => {
		data.subscription.unsubscribe()
	}
})