import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_ROUTES = [
  "/",
  "/privacy-policy",
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/forbidden",
];

const PRIVATE_ROUTES = [
  "/dashboard",
  "/calendar",
  "/settings",
  "/members",
  "/notifications",
  "/regularization",
  "/retualistic",
  "/treasury",
];

const updateSession = async (request: NextRequest) => {
  const supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) =>
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          ),
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isPublicRoute = PUBLIC_ROUTES.includes(request.nextUrl.pathname);
  const isPrivateRoute = PRIVATE_ROUTES.includes(request.nextUrl.pathname);

  // If the user is not authenticated and tries to access a private route, redirect them to the unauthorized page.
  if (!user && isPrivateRoute && !isPublicRoute) {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  // If the user is authenticated and tries to access the sign-in or sign-up page, redirect them to the dashboard.
  if (
    user &&
    (request.nextUrl.pathname === "/sign-in" ||
      request.nextUrl.pathname === "/sign-up")
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return supabaseResponse;
};

export { updateSession };
