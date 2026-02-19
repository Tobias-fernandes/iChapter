import type { Metadata } from "next";
import { Cookie, Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import { ReactNode } from "react";
import ThemeLayout from "@/components/layout/themeLayout";
import ToasterLayout from "@/components/layout/toasterLayout";
import CookieConsentLayout from "@/components/layout/cookieConsentLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "iChapter - Sistema de gerenciamento de capítulos",
  description:
    "iChapter é um sistema de gerenciamento de capítulos para capítulos regulares. Ele permite criar, organizar e gerenciar capítulos, membros e eventos de forma eficiente.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeLayout>
          <ToasterLayout>
            <CookieConsentLayout>{children}</CookieConsentLayout>
          </ToasterLayout>
        </ThemeLayout>
      </body>
    </html>
  );
}
