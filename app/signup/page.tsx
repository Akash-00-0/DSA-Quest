import AuthForm from "@/components/auth/AuthForm";
import { redirectIfAuthenticated } from "@/lib/supabase/redirect-authenticated";

export default async function SignupPage() {
  await redirectIfAuthenticated();
  return <AuthForm mode="signup" />;
}
