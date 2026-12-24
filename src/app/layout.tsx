import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

const title = "Aqua · El clima de tu ciudad";
const description = "Clima actual, pronóstico por hora y a 7 días para cualquier ciudad.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aqua-wine.vercel.app"),
  title,
  description,
  authors: [{ name: "Dylan Magallón", url: "https://github.com/magthx" }],
  openGraph: { title, description, siteName: "Aqua", locale: "es_MX", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0c4a6e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geist.className} antialiased`}>{children}</body>
    </html>
  );
}
