import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Amirid | Smart EV Home Charging",
  description:
    "Amirid delivers fast, reliable, and beautifully designed EV charging solutions for the modern home. Configure and order your smart home charger today.",
  keywords: [
    "EV charger",
    "home charger",
    "electric vehicle",
    "smart charging",
    "Amirid",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
