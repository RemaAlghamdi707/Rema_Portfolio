import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import { fontVariables } from "./fonts";
import "@/styles/globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: "404 — Page not found" };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="shell flex min-h-screen flex-col items-start justify-center gap-6">
          <p className="eyebrow !text-accent-deep">404</p>
          <h1 className="display-lg">This page doesn&apos;t exist.</h1>
          <p lang="ar" dir="rtl" className="text-lg text-muted">
            هذه الصفحة غير موجودة.
          </p>
          {/* A plain anchor: this document sits outside the app's root layout. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="btn btn-primary">
            Back to home
          </a>
        </main>
      </body>
    </html>
  );
}
