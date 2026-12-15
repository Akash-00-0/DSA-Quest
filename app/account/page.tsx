import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthSessionMissingError } from "@supabase/supabase-js";
import SignOutButton from "@/components/auth/SignOutButton";
import ResetProgressButton from "@/components/auth/ResetProgressButton";
import styles from "@/components/auth/Auth.module.css";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  if (!getSupabaseConfig()) redirect("/login?error=configuration");
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError && !isAuthSessionMissingError(authError) && authError.status !== 401 && authError.status !== 403) {
    console.error("Could not verify the Supabase session:", authError.message);
    return (
      <main className={styles.page}>
        <section className={styles.card}>
          <h1>Account unavailable</h1>
          <p className={styles.error} role="alert">Your session could not be verified. Please try again later.</p>
          <p className={styles.footer}><Link href="/">Return to the adventure</Link></p>
        </section>
      </main>
    );
  }
  if (!user || authError) redirect("/login");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <Link href="/" className={styles.brand}>🧭 DSA <strong>QUEST</strong></Link>
        <p className={styles.eyebrow}>YOUR ACCOUNT</p>
        <h1>Welcome, explorer</h1>
        <p className={styles.description}>Your account is connected to DSA Quest.</p>
        {error || !profile ? (
          <p className={styles.error} role="alert">Your profile could not be loaded. Check that the database migration has been applied.</p>
        ) : (
          <dl className={styles.details}>
            <div><dt>Full name</dt><dd>{profile.full_name || "Not provided"}</dd></div>
            <div><dt>Email</dt><dd>{profile.email || "Not provided"}</dd></div>
          </dl>
        )}
        <ResetProgressButton />
        <SignOutButton />
        <p className={styles.footer}><Link href="/">Return to the adventure</Link></p>
      </section>
    </main>
  );
}
