import styles from './page.module.css';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Cybersecurity Awareness Project',
  description: 'Privacy policy for the live cybersecurity awareness demonstration at our school expo.',
};

export default function PrivacyPolicy() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.lastUpdated}>Last updated: {new Date().toLocaleDateString()}</p>

        <div className={styles.importantNotice}>
          <p>
            <strong>⚠️ Live Public Demonstration:</strong> This website is an active cybersecurity
            awareness project being showcased at a school expo. When you visit this page, certain
            browser-exposed data is captured in real-time and sent to a <strong>publicly visible Discord
            channel</strong> to demonstrate how much information websites can access without any hacking.
          </p>
          <p style={{ marginTop: '1rem' }}>
            <strong>🗑️ Automatic Data Deletion:</strong> All data posted to the Discord channel is
            automatically deleted after the demonstration ends. We do not retain, sell, transfer,
            or use this data for any purpose beyond this live educational exercise.
          </p>
        </div>

        <div className={styles.section}>
          <h2>1. Purpose of This Project</h2>
          <p>
            This project is an educational cybersecurity awareness demonstration created for a
            school/college technology expo. Its goal is to show a live audience exactly what
            information a website can collect from a visitor — all using standard, publicly
            documented browser APIs — without installing any software or malware on the visitor's device.
          </p>
        </div>

        <div className={styles.section}>
          <h2>2. What Data We Collect</h2>
          <p>When you visit this website and grant the requested permission, the following data is collected and displayed live on our Discord channel:</p>
          <ul style={{ marginTop: '0.75rem', paddingLeft: '1.5rem', lineHeight: '2' }}>
            <li><strong>GPS Location</strong> — Latitude, longitude, and accuracy radius (requires your explicit browser permission)</li>
            <li><strong>IP Address</strong> — Your public internet IP address (visible to any web server you connect to)</li>
            <li><strong>Operating System & Platform</strong> — e.g., Android, Windows, iOS</li>
            <li><strong>Browser User Agent</strong> — The browser type and version string</li>
            <li><strong>Screen Resolution</strong> — Your device's display size</li>
            <li><strong>Timezone</strong> — Your local timezone (e.g., Asia/Kolkata)</li>
            <li><strong>Language</strong> — Your browser's language setting</li>
            <li><strong>CPU Cores</strong> — Number of logical processor cores on your device</li>
            <li><strong>Device Memory</strong> — Approximate RAM of your device</li>
            <li><strong>Network Type</strong> — Connection speed category (e.g., 4G, WiFi)</li>
            <li><strong>Cookie Status</strong> — Whether cookies are enabled in your browser</li>
            <li><strong>Do Not Track</strong> — Whether you have enabled the DNT setting</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2>3. What We Do NOT Collect</h2>
          <p>To be absolutely clear, we do <strong>not</strong> collect and cannot access:</p>
          <ul style={{ marginTop: '0.75rem', paddingLeft: '1.5rem', lineHeight: '2' }}>
            <li>Saved passwords or browser credentials</li>
            <li>Browsing history or cookies from other websites</li>
            <li>SIM card data, IMEI, or phone numbers</li>
            <li>Photos, files, or microphone/camera data</li>
            <li>Any information from other apps on your device</li>
          </ul>
          <p style={{ marginTop: '0.75rem' }}>
            Modern browsers implement strict security boundaries (the "sandbox") that prevent any website from accessing these sensitive items.
          </p>
        </div>

        <div className={styles.section}>
          <h2>4. How the Data is Used</h2>
          <p>
            All collected data is sent in real-time to a Discord channel that is being displayed
            publicly during the expo demonstration. The sole purpose is to visually illustrate
            to the live audience that this information is freely available to any website a user
            visits. There is no server-side database, no analytics platform, and no long-term storage.
          </p>
        </div>

        <div className={styles.section}>
          <h2>5. Data Retention & Deletion</h2>
          <p>
            Data sent to the Discord channel is retained only for the duration of the expo event.
            Following the demonstration, all messages in the channel are permanently deleted.
            No backups are created. You may also contact the project author directly to request
            immediate deletion of any captured data at any time.
          </p>
        </div>

        <div className={styles.section}>
          <h2>6. Your Rights & Choices</h2>
          <p>
            You have full control. If you do not grant location permission when prompted, no location
            data is collected — though other browser-level metadata (such as IP address and device info)
            is still visible to the web server as part of how the internet works. You may leave this
            website at any time.
          </p>
        </div>

        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
