import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AOSProvider } from "./components/providers/AosProvider";
import { LanguageProvider } from "./components/providers/LanguageProvider";

const inter = Inter({ subsets: ["latin"] });
const siteUrl = "https://fandyahmad.vercel.app";
const siteTitle = "Portofolio Fandy Ahmad | Software Engineer";
const siteDescription =
  "Portofolio Fandy Ahmad Febrian, Software Engineer dan mahasiswa Teknik Informatika UNESA dengan pengalaman proyek software personal, akademik, dan tim.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Portofolio Fandy Ahmad",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <LanguageProvider>
          <AOSProvider>{children}</AOSProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}