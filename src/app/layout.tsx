import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import StoreBanner from "@/components/StoreBanner";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import JsonLd from "@/components/JsonLd";
import { IntroOpening } from "@/components/IntroOpening";
import { CartProvider } from "@/hooks/useCart";
import { MenuProvider } from "@/hooks/useMenu";
import { siteConfig } from "@/config/site";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Martabak Manis, Kue Basah & Kering`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `${siteConfig.tagline}. ${siteConfig.address}.`,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.tagline,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "id_ID",
    type: "website",
    images: ["/images/martabak-manis.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${playfair.variable} ${poppins.variable} antialiased`}>
        <IntroOpening />
        <MenuProvider>
          <CartProvider>
            <Navbar />
            <StoreBanner />
            <main>{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </MenuProvider>
        <JsonLd />
      </body>
    </html>
  );
}
