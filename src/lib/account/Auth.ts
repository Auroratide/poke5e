import { supabase } from "$lib/supabase"
import { signInAsDevUser } from "./DevUser"

async function signOut() {
	await supabase.auth.signOut()
}

export const Auth = {
	signInAsDevUser,
	signOut,
} as const
