import { Providers } from "@/components/providers/providers";
import { AppLayout } from "@/layout/app-layout";
import type { Metadata } from "next";
import { Inria_Serif, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const inriaSerif = Inria_Serif({
  variable: "--font-inria-serif",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Vitality | Healthcare Management Platform",
    template: "%s | Vitality",
  },
  description:
    "Vitality is a modern healthcare management platform designed for clinics and hospitals. Manage doctors, patients, appointments, and medical workflows efficiently through an advanced admin dashboard and doctor portal.",

  keywords: [
    "healthcare platform",
    "hospital management system",
    "clinic management software",
    "doctor portal",
    "patient management",
    "appointment scheduling",
    "medical dashboard",
    "healthcare SaaS",
  ],

  authors: [{ name: "Vitality Team" }],
  creator: "Vitality",
  publisher: "Vitality",

  metadataBase: new URL("https://vitalityhealth.com"),

  openGraph: {
    title: "Vitality | Healthcare Management Platform",
    description:
      "Manage clinics, doctors, patients, and appointments with Vitality's modern healthcare management platform.",
    url: "https://vitalityhealth.com",
    siteName: "Vitality",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Vitality | Healthcare Management Platform",
    description:
      "A powerful healthcare management system for doctors, clinics, and hospitals.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${inter.variable} ${inriaSerif.variable} antialiased`}
      >
        <Providers>
          <AppLayout>{children}</AppLayout>
        </Providers>
      </body>
    </html>
  );
}
