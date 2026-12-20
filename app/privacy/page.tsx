import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/legal/LegalPage.module.css";

export const metadata: Metadata = { title: "Privacy Policy | DSA Quest" };

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <article className={styles.content}>
        <Link href="/" className={styles.brand}>🧭 DSA QUEST</Link>
        <h1>Privacy Policy</h1>
        <p>Last updated: December 14, 2026</p>

        <h2>About this policy</h2>
        <p>DSA Quest is a learning application operated by DSA Quest. This policy explains how the application currently handles information when you use its learning features or an account.</p>

        <h2>Email and password accounts</h2>
        <p>When you register, you provide your full name, email address and password. DSA Quest sends these to Supabase Authentication to create your account. Supabase Auth manages your password, email confirmation, sign-in and password reset; DSA Quest does not store your password in its own profile or other application tables.</p>
        <p>Supabase Auth assigns an account ID. The application&apos;s database setup creates a profile linked to that ID, with your name, email address and account timestamps. Your name and email are used to identify and display your account.</p>

        <h2>Google sign-in and Google user data</h2>
        <p>If you choose Continue with Google, you sign in with Google through Supabase Auth. Google provides account identity information to Supabase, including an account identifier and, where available, your name, email address and profile picture URL. Supabase uses this information to authenticate you; the DSA Quest profile stores the name, email and picture URL when provided. The account page displays your name and email, and the home page displays your first name and profile picture when available. Your browser loads the picture from its provider.</p>
        <p>DSA Quest uses this information to identify your account, establish your session and create or display your profile. It does not use Google user data for advertising or unrelated purposes. The application does not request access to your Gmail, Google Drive or other Google services.</p>

        <h2>Where learning data is stored</h2>
        <p>Currently, your XP, completed topics, unlocked worlds and completed challenges are stored in your browser&apos;s local storage on your device. Personal notes are also stored in that browser, by topic. This applies even when you sign in: the app does not currently sync that progress or those notes to your account or across devices.</p>
        <p>People who can use the same browser may be able to see or change this local data. Clearing browser site data can remove it. The account page&apos;s reset-progress action resets local progress but does not delete notes.</p>
        <p>The Supabase database schema includes tables for account progress, notes and problem status, and creates an initial progress record with a new account. The current learning interface does not save your learning progress, notes or problem-solving status to those tables, and it does not track solved coding questions.</p>

        <h2>Sessions and service providers</h2>
        <p>Supabase Auth uses session information stored in browser cookies to keep you signed in. Your account and profile information are stored by Supabase. Google processes your information when you choose Google sign-in, and Vercel hosts the website. These services receive information needed to provide their respective services; they may process technical information such as IP addresses and request logs.</p>
        <p>DSA Quest shares Google user data with Supabase as part of authentication and account storage, and the website is served through Vercel. Links to external learning sites take you to services governed by their own privacy practices.</p>

        <h2>Account security</h2>
        <p>Supabase Auth manages authentication, and the account page checks your session before displaying profile information. The application&apos;s Supabase database migration enables Row Level Security policies intended to restrict profile, progress, note and problem-status records to their authenticated owner. These controls apply to the Supabase tables when the migration has been applied; they do not protect notes or progress stored in a shared browser. No security measure can guarantee absolute protection.</p>

        <h2>Access, correction and deletion requests</h2>
        <p>To request access to, correction of or deletion of your account information, email <a href="mailto:akash00100singh@gmail.com">akash00100singh@gmail.com</a>. The application does not currently offer an in-app account deletion or profile editing feature. Account requests do not automatically remove information stored in your browser; you can clear your browser&apos;s site data to remove local progress and notes.</p>
        <p>Depending on your location, you may have additional rights under applicable law. If you contact us, we receive the information in your message so that we can respond.</p>

        <h2>Changes and contact</h2>
        <p>We may update this policy when the service or its data practices change. For privacy questions or requests, contact DSA Quest at <a href="mailto:akash00100singh@gmail.com">akash00100singh@gmail.com</a>.</p>
        <nav className={styles.links} aria-label="Legal links"><Link href="/">Home</Link><Link href="/terms">Terms of Service</Link></nav>
      </article>
    </main>
  );
}
