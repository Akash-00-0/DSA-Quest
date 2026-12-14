import AuthForm from "@/components/auth/AuthForm";

export default async function ForgotPasswordPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <AuthForm mode="forgot" initialError={error ? "Please request a new password reset link and open it in the same browser." : ""} />;
}
