"use server";

import { createClient } from "@/shared/lib/supabase/supabaseServer";

export async function signOut() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error: error.message };
  }

  return { error: null };
}
