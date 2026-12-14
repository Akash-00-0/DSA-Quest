"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import styles from "./Auth.module.css";

export default function SignOutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function signOut() {
    setLoading(true);
    setError("");
    try {
      const { error: signOutError } = await createClient().auth.signOut({ scope: "local" });
      if (signOutError) throw signOutError;
      router.replace("/");
      router.refresh();
    } catch (signOutError) {
      setError(signOutError instanceof Error ? signOutError.message : "Could not sign out. Please try again.");
      setLoading(false);
    }
  }

  return (
    <>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.primary} type="button" onClick={signOut} disabled={loading}>
        {loading ? "Signing out…" : "Sign out"}
      </button>
    </>
  );
}
