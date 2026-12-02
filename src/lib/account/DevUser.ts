import { supabase } from "$lib/supabase"

/**
 * For use locally only
 */
export type DevUser = {
	email: string,
	password: string,
}

export const DevUser: Record<string, DevUser> = {
	Renibel: {
		email: "renibel@example.com",
		password: "password",
	},
	Iris: {
		email: "iris@example.com",
		password: "password",
	},
} as const

export async function signInAsDevUser(user: DevUser) {
	const result = await supabase.auth.signInWithPassword(user)

	if (result.error?.code === "invalid_credentials") {
		await supabase.auth.signUp(user)
	}
}
