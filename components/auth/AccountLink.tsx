"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { isAuthSessionMissingError } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { firstName, profileImageUrl } from "@/lib/supabase/profile";
import styles from "./AccountLink.module.css";

type Account = { name: string; avatar: string | null };

export default function AccountLink() {
  const [account, setAccount] = useState<Account | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (!getSupabaseConfig()) return;
    const supabase = createClient();
    let active = true;
    let requestId = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function loadAccount(id: number) {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (!active || id !== requestId) return;
      if (error || !user) {
        if (error && !isAuthSessionMissingError(error)) {
          console.error("Could not load the account:", error.message);
        }
        setAccount(null);
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, avatar_url")
        .eq("id", user.id)
        .maybeSingle();
      if (!active || id !== requestId) return;
      if (profileError) console.error("Could not load the account profile:", profileError.message);
      setAccount({
        name: firstName(profile?.full_name) ?? firstName(user.user_metadata.full_name) ?? firstName(user.user_metadata.name) ?? "Account",
        avatar: profileImageUrl(profile?.avatar_url) ?? profileImageUrl(user.user_metadata.avatar_url) ?? profileImageUrl(user.user_metadata.picture),
      });
      setImageFailed(false);
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const id = ++requestId;
      if (timer) clearTimeout(timer);
      if (!session) {
        setAccount(null);
        return;
      }
      timer = setTimeout(() => {
        void loadAccount(id).catch((error: unknown) => {
          if (!active || id !== requestId) return;
          console.error("Could not load the account:", error);
          setAccount(null);
        });
      }, 0);
    });

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, []);

  return (
    <Link href="/account" className={styles.link}>
      {account?.avatar && !imageFailed ? (
        <Image className={styles.avatar} src={account.avatar} alt="" width={24} height={24} unoptimized onError={() => setImageFailed(true)} referrerPolicy="no-referrer" />
      ) : <span aria-hidden="true">👤</span>}
      <span className={styles.name}>{account?.name ?? "Account"}</span>
    </Link>
  );
}
