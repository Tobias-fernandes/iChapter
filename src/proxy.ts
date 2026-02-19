import { ProxyConfig, type NextRequest } from "next/server";
import { updateSession } from "./shared/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config: ProxyConfig = {
  matcher: ["/((?!_next|api|static|favicon.ico).*)"],
};
