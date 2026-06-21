import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter, Pinyon_Script } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Barber Shoppe · Kirkland, WA · Est. 1964",
  description:
    "A true traditional gentlemen's barbershop in Juanita Village, Kirkland, Washington. Skilled professional master barbers, walk-ins only, open seven days a week from 7:30 a.m. to 6:00 p.m. Originally Bitz Barbershop, opened June 1964.",
  openGraph: {
    title: "The Barber Shoppe · Kirkland, WA · Est. 1964",
    description:
      "A true traditional gentlemen's barbershop in Juanita Village. Walk-ins only, open 7 days a week, 7:30 to 6:00.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${pinyon.variable} antialiased`}
    >
      <body className="bg-paper min-h-screen text-mahogany">{children}</body>
    </html>
  );
}
