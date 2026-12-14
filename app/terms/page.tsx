import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/legal/LegalPage.module.css";

export const metadata: Metadata = { title: "Terms of Service | DSA Quest" };

export default function TermsPage() {
  return (
    <main className={styles.page}>
      <article className={styles.content}>
        <Link href="/" className={styles.brand}>🧭 DSA QUEST</Link>
        <h1>Terms of Service</h1>
        <p>Draft prepared December 14, 2026</p>
        <p className={styles.draft}>These terms are a draft for the DSA Quest operator to review before publication.</p>

        <h2>Using DSA Quest</h2>
        <p>DSA Quest provides educational material and practice guidance for learning data structures and algorithms. By using the service, you agree to use it lawfully and not interfere with its operation or other users&apos; access.</p>

        <h2>Accounts</h2>
        <p>You may use available guest features or sign in with an account. You are responsible for keeping your sign-in details secure and for activity under your account. Contact us if you believe your account has been compromised.</p>

        <h2>Learning content and progress</h2>
        <p>Learning materials are provided for educational purposes and may contain errors or change over time. Practice links may lead to third-party services. Currently, progress and notes are stored in your browser, not synchronized to your account, and may be lost if browser data is cleared.</p>

        <h2>Availability and responsibility</h2>
        <p>The service is provided on an &quot;as available&quot; basis. Features may change or be unavailable. To the extent permitted by applicable law, DSA Quest does not guarantee uninterrupted access or that learning materials are error-free. Nothing in these terms removes rights you cannot waive under applicable law.</p>

        <h2>Privacy and contact</h2>
        <p>Our <Link href="/privacy">Privacy Policy</Link> describes how the application handles information. Contact <a href="mailto:akash00100singh@gmail.com">akash00100singh@gmail.com</a> with questions about the service or these terms.</p>
        <nav className={styles.links} aria-label="Legal links"><Link href="/">Home</Link><Link href="/privacy">Privacy Policy</Link></nav>
      </article>
    </main>
  );
}
