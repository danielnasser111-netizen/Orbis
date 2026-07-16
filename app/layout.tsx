import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.DEPLOY_PRIME_URL ??
  process.env.URL ??
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Orbis / Art — Moving Images Beyond Earth",
  description:
    "Orbis is an evolving digital artwork exploring distance, form, light, and silence through moving image.",
  keywords: ["Orbis", "digital art", "moving image", "space art", "generative art"],
  authors: [{ name: "Orbis Studio" }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "Orbis / Art — Moving Images Beyond Earth",
    description: "An evolving digital artwork observing distance, matter, and the quiet between signals.",
    url: siteUrl,
    siteName: "Orbis / Art",
    images: [{ url: "/og.png", width: 1672, height: 937, alt: "Orbis / Art — Moving Images Beyond Earth" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbis / Art — Moving Images Beyond Earth",
    description: "An evolving digital artwork observing distance, matter, and the quiet between signals.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
