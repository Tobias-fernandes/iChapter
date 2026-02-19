"use server";

import { createClient } from "@/shared/lib/supabase/supabaseServer";

export async function signOut() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return {
      success: false,
      error:
        "Ocorreu um erro ao tentar sair. Verifique sua conexão e tente novamente.",
    };
  }

  return { success: true, error: null };
}
