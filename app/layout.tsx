import type { Metadata } from "next";
import "./globals.css";
import { Layout } from "@/components/layout";

export const metadata: Metadata = {
  title: "Salam Mukti Foundation | Yayasan Crowdfunding Sosial",
  description: "Yayasan Salam Mukti Foundation - Platform crowdfunding untuk membantu sesama. Bergabunglah dengan ribuan donatur dalam menyebarkan kebaikan.",
  keywords: "donasi, crowdfunding, yayasan, sosial, pendidikan, kesehatan, zakat, sedekah",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
