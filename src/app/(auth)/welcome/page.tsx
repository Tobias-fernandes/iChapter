import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/supabaseServer";
import ConfettiFireworks from "./_components/firework";
import WelcomeText from "./_components/text";

export default async function WelcomePage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    redirect("/sign-in");
  }

  return (
    <>
      <ConfettiFireworks />
      <WelcomeText />
    </>
  );
}
