"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import styles from "./Auth.module.css";

type Mode = "login" | "signup" | "forgot" | "reset";

const headings: Record<Mode, { title: string; description: string }> = {
  login: { title: "Welcome back, explorer", description: "Sign in to continue your adventure." },
  signup: { title: "Start your adventure", description: "Create an account to make DSA Quest your own." },
  forgot: { title: "Reset your password", description: "We’ll send you a link to choose a new password." },
  reset: { title: "Choose a new password", description: "Enter and confirm your new password." },
};

function messageForError(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export default function AuthForm({ mode, initialError = "" }: { mode: Mode; initialError?: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState(initialError);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (mode === "signup" && !name.trim()) {
      setError("Enter your full name.");
      return;
    }
    if ((mode === "signup" || mode === "reset") && password.length < 8) {
      setError("Your password must be at least 8 characters.");
      return;
    }
    if ((mode === "signup" || mode === "reset") && password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const address = email.trim();
      const callback = new URL("/auth/callback", window.location.origin);

      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: address,
          password,
          options: { data: { full_name: name.trim() }, emailRedirectTo: callback.toString() },
        });
        if (authError) throw authError;
        if (data.session) {
          router.replace("/account");
          router.refresh();
          return;
        }
        setMessage("If registration can be completed, check your email for a confirmation link. Open it in this browser.");
      } else if (mode === "login") {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: address, password });
        if (authError) throw authError;
        router.replace("/account");
        router.refresh();
        return;
      } else if (mode === "forgot") {
        callback.searchParams.set("next", "/reset-password");
        const { error: authError } = await supabase.auth.resetPasswordForEmail(address, {
          redirectTo: callback.toString(),
        });
        if (authError) throw authError;
        setMessage("If an account exists for this address, check your email for a reset link. Open it in this browser.");
      } else {
        const { error: authError } = await supabase.auth.updateUser({ password });
        if (authError) throw authError;
        setPassword("");
        setConfirmation("");
        setMessage("Your password has been updated.");
      }
    } catch (authError) {
      setError(messageForError(authError));
    } finally {
      setLoading(false);
    }
  }

  async function signInWithGoogle() {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const { error: authError } = await createClient().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: new URL("/auth/callback?next=home", window.location.origin).toString() },
      });
      if (authError) throw authError;
    } catch (authError) {
      setError(messageForError(authError));
      setLoading(false);
    }
  }

  const { title, description } = headings[mode];
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <Link href="/" className={styles.brand}>🧭 DSA <strong>QUEST</strong></Link>
        <p className={styles.eyebrow}>YOUR DSA ADVENTURE</p>
        <h1>{title}</h1>
        <p className={styles.description}>{description}</p>

        {(mode === "login" || mode === "signup") && (
          <>
            <button type="button" className={styles.google} disabled={loading} onClick={signInWithGoogle}>
              Continue with Google
            </button>
            <div className={styles.divider}><span>or continue with email</span></div>
          </>
        )}

        <form className={styles.form} onSubmit={submit}>
          {mode === "signup" && (
            <label>
              Full name
              <input autoComplete="name" required maxLength={200} value={name} onChange={(event) => setName(event.target.value)} />
            </label>
          )}
          {mode !== "reset" && (
            <label>
              Email address
              <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
          )}
          {mode !== "forgot" && (
            <label>
              {mode === "reset" ? "New password" : "Password"}
              <input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "login" ? undefined : 8} value={password} onChange={(event) => setPassword(event.target.value)} />
            </label>
          )}
          {(mode === "signup" || mode === "reset") && (
            <label>
              Confirm password
              <input type="password" autoComplete="new-password" required value={confirmation} onChange={(event) => setConfirmation(event.target.value)} />
            </label>
          )}
          {mode === "login" && <Link className={styles.subtleLink} href="/forgot-password">Forgot password?</Link>}
          {error && <p className={styles.error} role="alert">{error}</p>}
          {message && <p className={styles.success} role="status">{message}</p>}
          <button className={styles.primary} type="submit" disabled={loading}>
            {loading ? "Please wait…" : mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Update password"}
          </button>
        </form>

        <p className={styles.footer}>
          {mode === "login" ? <>New to DSA Quest? <Link href="/signup">Create an account</Link></> :
            mode === "signup" ? <>Already have an account? <Link href="/login">Sign in</Link></> :
              mode === "reset" ? <Link href="/account">Go to your account</Link> : <Link href="/login">Back to sign in</Link>}
        </p>
        <p className={styles.footer}><Link href="/privacy">Privacy Policy</Link> · <Link href="/terms">Terms of Service</Link></p>
      </section>
    </main>
  );
}
