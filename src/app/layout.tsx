import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Shree Sankar Mandir | A Sacred Sanctuary of Peace",
  description: "Experience divine darshan of Lord Shiva, Ganesha, and Hanuman at Shree Sankar Mandir. Join our daily aarti, festivals, and spiritual community.",
  keywords: ["Temple", "Hindu Temple", "Shiva Mandir", "Online Donation", "Live Darshan", "Aarti Schedule"],
  openGraph: {
    title: "Shree Sankar Mandir - Official Website",
    description: "Daily Live Darshan, Aarti Timings, and Online Seva.",
    url: "https://shreesankarmandir.com",
    siteName: "Shree Sankar Mandir",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shree Sankar Mandir",
    description: "Experience spirituality from anywhere.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-spiritual text-orange-950`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}