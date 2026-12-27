import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "NUCover — NU Assignment Cover Page Maker",
  description:
    "National University (NU) ছাত্রদের জন্য ফ্রি assignment, in-course, term paper ও practical cover page বানান। তথ্য বসান, live preview দেখুন, A4 PDF download করুন।",
  keywords: [
    "NU assignment cover page",
    "National University cover page",
    "assignment cover page maker Bangladesh",
    "জাতীয় বিশ্ববিদ্যালয় কভার পেজ",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${hind.variable} ${notoSerif.variable} h-full`}>
      <body className="min-h-full bg-emerald-50/60 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
