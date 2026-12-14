import { redirect } from "next/navigation";
import { isAuthSessionMissingError } from "@supabase/supabase-js";
import AuthForm from "@/components/auth/AuthForm";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export default async function ResetPasswordPage() {
  if (!getSupabaseConfig()) redirect("/login?error=configuration");
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error && !isAuthSessionMissingError(error) && error.status !== 401 && error.status !== 403) {
    console.error("Could not verify the password reset session:", error.message);
    return <AuthForm mode="forgot" initialError="Your session could not be verified. Please try again later." />;
  }
  if (error || !user) redirect("/forgot-password?error=session");
  return <AuthForm mode="reset" />;
}
