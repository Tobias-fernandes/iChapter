"use server";

import { createClient } from "@/shared/lib/supabase/supabaseServer";

export async function signIn(email: string, password: string) {
  // const supabase = await createClient();

  // const { error } = await supabase.auth.signInWithPassword({
  //   email,
  //   password,
  // });

  // if (error) {
  //   return {
  //     success: false,
  //     error:
  //       "Ocorreu um erro ao tentar entrar. Verifique suas credenciais e tente novamente.",
  //   };
  // }

  return { success: true, error: null };
}
