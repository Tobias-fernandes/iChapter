"use server";

import { createClient } from "@/shared/lib/supabase/supabaseServer";

export async function signup(email: string, password: string) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  // if (error) {
  //   return {
  //     success: false,
  //     error:
  //       "Ocorreu um erro ao tentar criar sua conta. Verifique sua conexão e tente novamente.",
  //   };
  // }

  if (error) {
    console.error("SUPABASE ERROR:", error);
    return {
      success: false,
      error: error.message,
    };
  }

  return { success: true, error: null };
}
