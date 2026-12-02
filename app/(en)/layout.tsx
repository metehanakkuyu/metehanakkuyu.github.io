import type { Metadata } from "next";
import { dict } from "@/lib/content";
import "../fonts";
import "../globals.css";

const t = dict.en;

export const metadata: Metadata = {
  metadataBase: new URL("https://metehanakkuyu.github.io"),
  title: t.meta.title,
  description: t.meta.description,
  alternates: { canonical: "/en/", languages: { nl: "/", en: "/en/" } },
  openGraph: { title: t.meta.title, description: t.meta.description, type: "website", locale: "en_GB" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
