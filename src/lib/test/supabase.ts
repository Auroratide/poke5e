import { PUBLIC_SUPABASE_KEY, PUBLIC_SUPABASE_URL } from "$env/static/public"
import { createClient } from "@supabase/supabase-js"

export function testSupabaseClient() {
	return createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_KEY, {
		auth: {
			persistSession: false,
			autoRefreshToken: false,
			storageKey: `test-${crypto.randomUUID()}`,
		},
	})
}
