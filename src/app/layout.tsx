import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const title = "Nuran Sahabandu — Full-stack developer focused on DevOps";
const description =
  "Portfolio of Nuran Sahabandu, a software engineering undergraduate at SLIIT and full-stack developer focused on DevOps.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nuran-sahabandu-portofolio.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Nuran Sahabandu", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#05070D",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <Nav />
        {children}
        <footer className="shell py-8 text-muted">© 2026 Nuran Sahabandu — Built with Next.js</footer>
      </body>
    </html>
  );
}
