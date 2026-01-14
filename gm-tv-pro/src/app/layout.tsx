import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GM TV PRO",
  description:
    "Capa interativa da GM TV PRO com acesso rápido ao streaming GM Martin Plus.",
  metadataBase: new URL("https://agentic-72b21b5f.vercel.app"),
  openGraph: {
    title: "GM TV PRO",
    description:
      "Experimente a GM TV PRO e acesse o streaming GM Martin Plus com um clique.",
    url: "https://agentic-72b21b5f.vercel.app",
    siteName: "GM TV PRO",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GM TV PRO",
    description:
      "Capa oficial da GM TV PRO com menu de acesso ao streaming GM Martin Plus.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
