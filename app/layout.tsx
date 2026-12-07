import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AOSProvider } from "./components/providers/AosProvider";
import { LanguageProvider } from "./components/providers/LanguageProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fandy Ahmad Febrian | Software Engineer",
  description:
    "Portfolio Fandy Ahmad Febrian, Software Engineer dan mahasiswa Teknik Informatika UNESA dengan pengalaman proyek software personal, akademik, dan tim.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={inter.className}>
        <LanguageProvider>
          <AOSProvider>{children}</AOSProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}