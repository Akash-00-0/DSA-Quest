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
        <p>Draft prepared December 14, 2026</p>
        <p className={styles.draft}>This policy is a draft for the DSA Quest operator to review before publication.</p>

        <h2>About DSA Quest</h2>
        <p>DSA Quest is a learning application operated by DSA Quest. This policy describes how the current application handles information when you browse, learn or use an account.</p>

        <h2>Information we handle</h2>
        <ul>
          <li>When you register with email, you provide your name, email address and password. Supabase Authentication manages passwords; DSA Quest does not store passwords in its profile table.</li>
          <li>If you choose Google sign-in, Google and Supabase provide account information such as your name, email address and profile picture, when available. We use this information to authenticate you and create your profile.</li>
          <li>Your learning progress and personal notes are currently saved in your browser on your device, including when you are signed in. Other people using the same browser may be able to access them. Clearing browser data may remove them.</li>
          <li>When you contact us, we receive the information you include in your message. Service providers may also process technical information such as IP addresses and request logs to operate and secure the service.</li>
        </ul>

        <h2>How information is used and shared</h2>
        <p>We use account information to provide sign-in, maintain sessions, display your account details and respond to requests. Supabase provides authentication and database hosting; Google provides sign-in when you choose it; Vercel hosts the application. These providers process information as needed to provide their services. External learning links lead to third-party sites with their own privacy practices.</p>
        <p>Google account information is used for authentication and your DSA Quest profile. It is not used to access your Google Drive, Gmail or other Google services.</p>

        <h2>Cookies and browser storage</h2>
        <p>Authentication uses browser cookies to maintain your session. DSA Quest also uses browser local storage for learning progress and notes. Clearing these may sign you out or permanently remove locally saved data.</p>

        <h2>Retention and your choices</h2>
        <p>Account information is retained while your account exists or as needed to operate the service and handle legal or security obligations. To request access to, correction of or deletion of your account information, contact us. Depending on your location, applicable law may provide additional rights. You can remove locally stored progress and notes by clearing your browser&apos;s site data.</p>
        <p>Resetting progress in the current app leaves notes intact. Account-specific progress and note synchronization are not yet available; this policy should be updated if that changes.</p>

        <h2>Security and changes</h2>
        <p>We use Supabase Authentication and access controls intended to restrict account data to its owner. No online service can guarantee absolute security. We may update this policy as the service changes.</p>

        <h2>Contact</h2>
        <p>Email DSA Quest at <a href="mailto:akash00100singh@gmail.com">akash00100singh@gmail.com</a> with privacy questions or requests.</p>
        <nav className={styles.links} aria-label="Legal links"><Link href="/">Home</Link><Link href="/terms">Terms of Service</Link></nav>
      </article>
    </main>
  );
}
