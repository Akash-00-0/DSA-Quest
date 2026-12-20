import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const config = getSupabaseConfig();
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next");
  const destination = next === "/reset-password" ? "/reset-password" : next === "home" ? "/" : "/account";
  const failure = new URL("/login", url.origin);
  failure.searchParams.set("error", config ? "callback" : "configuration");

  if (!config || !code || url.searchParams.has("error")) {
    return NextResponse.redirect(failure);
  }

  const response = NextResponse.redirect(new URL(destination, url.origin));
  response.headers.set("Cache-Control", "private, no-store");
  const supabase = createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
      },
    },
  });

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    console.error("Supabase authentication callback failed:", error.message);
    const errorResponse = NextResponse.redirect(failure);
    errorResponse.headers.set("Cache-Control", "private, no-store");
    response.cookies.getAll().forEach((cookie) => errorResponse.cookies.set(cookie));
    return errorResponse;
  }
  return response;
}
