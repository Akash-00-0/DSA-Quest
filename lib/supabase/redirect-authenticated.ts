import { isAuthSessionMissingError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { getSupabaseConfig } from "./config";
import { createClient } from "./server";

export async function redirectIfAuthenticated() {
  if (!getSupabaseConfig()) return;
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (user && !error) redirect("/account");
  if (error && !isAuthSessionMissingError(error) && error.status !== 401 && error.status !== 403) {
    console.error("Could not check the Supabase session:", error.message);
  }
}
