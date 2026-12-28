import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";

const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const notoSerif = Noto_Serif_Bengali({
  variable: "--font-noto-serif",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Deploy-এর পর link বদলালে শুধু এই একটা line বদলালেই হবে
export const SITE_URL = "https://nucover.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "YcVqko1TIWcKYpxiT0BqGpSZkDSbDBxqKheFri7qbMI",
  },
  title: "NUCover — NU Assignment Cover Page Maker | জাতীয় বিশ্ববিদ্যালয় কভার পেজ",
  description:
    "National University (NU) ছাত্রদের জন্য ফ্রি assignment, in-course, term paper ও practical cover page বানান। তথ্য বসান, live preview দেখুন, A4 PDF download করুন। Login লাগবে না।",
  keywords: [
    "NU assignment cover page",
    "National University cover page",
    "assignment cover page maker Bangladesh",
    "NU cover page maker",
    "honours assignment cover page",
    "জাতীয় বিশ্ববিদ্যালয় কভার পেজ",
    "অ্যাসাইনমেন্ট কভার পেজ",
    "NU assignment front page",
  ],
  authors: [{ name: "MD Naimur Rahman" }],
  creator: "MD Naimur Rahman",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: SITE_URL,
    siteName: "NUCover",
    title: "NUCover — NU Assignment Cover Page Maker",
    description:
      "জাতীয় বিশ্ববিদ্যালয়ের ছাত্রদের জন্য ফ্রি cover page maker। তথ্য বসাও, A4 PDF download করো।",
  },
  twitter: {
    card: "summary_large_image",
    title: "NUCover — NU Assignment Cover Page Maker",
    description:
      "জাতীয় বিশ্ববিদ্যালয়ের ছাত্রদের জন্য ফ্রি cover page maker। তথ্য বসাও, A4 PDF download করো।",
  },
};

export const viewport: Viewport = {
  themeColor: "#047857",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "NUCover",
  url: SITE_URL,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  inLanguage: ["bn", "en"],
  description:
    "Free assignment cover page maker for National University (NU) students of Bangladesh.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "BDT" },
  author: { "@type": "Person", name: "MD Naimur Rahman" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${hind.variable} ${notoSerif.variable} h-full`}>
      <body className="min-h-full bg-emerald-50/60 text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
