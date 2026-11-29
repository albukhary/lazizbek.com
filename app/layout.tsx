import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = "Lazizbek Kahramonov · DevOps engineer & SRE";
const description =
  "DevOps engineer and SRE building and running infrastructure for distributed systems on AWS and on-premise: Kubernetes, Terraform, CI/CD and observability.";

export const metadata: Metadata = {
  metadataBase: new URL("https://lazizbek.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description,
    firstName: "Lazizbek",
    lastName: "Kahramonov",
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0e161c" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans antialiased min-h-screen">{children}</body>
    </html>
  );
}
