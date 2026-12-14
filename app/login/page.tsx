import AuthForm from "@/components/auth/AuthForm";
import { redirectIfAuthenticated } from "@/lib/supabase/redirect-authenticated";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  if (!error) await redirectIfAuthenticated();
  const message = error === "configuration"
    ? "Supabase is not configured. Add the project URL and publishable key to .env.local."
    : error === "callback"
      ? "The sign-in or email link could not be completed. It may have expired or been cancelled; please try again in the same browser."
      : "";
  return <AuthForm mode="login" initialError={message} />;
}
