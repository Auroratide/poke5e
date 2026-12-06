import type { SupabaseClient } from "@supabase/supabase-js"

export const UserActions = {
	async signUp(client: SupabaseClient): Promise<string> {
		const { data, error } = await client.auth.signUp({
			email: `user-${crypto.randomUUID()}@example.com`,
			password: crypto.randomUUID(),
		})

		if (error) throw error
		return data.user!.id
	},
	async signOut(client: SupabaseClient) {
		await client.auth.signOut()
	},
} as const
