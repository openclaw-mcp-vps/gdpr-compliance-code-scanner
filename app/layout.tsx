import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Compliance Code Scanner",
  description: "Scan your codebase for GDPR compliance violations. Detect unencrypted PII storage, missing consent mechanisms, and data retention issues."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2fdc8960-be5e-46af-8d9d-85e6c2b75c40"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
