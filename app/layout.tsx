import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "AI On Call Solutions | Never Miss a Call Again",
  description: "AI-powered phone receptionists for small businesses. 24/7 call answering, appointment booking, and lead capture. Setup in 48 hours. No contracts.",
  keywords: "AI phone receptionist, virtual receptionist, business phone service, AI call answering, appointment booking",
  openGraph: {
    title: "AI On Call Solutions | Never Miss a Call Again",
    description: "AI-powered phone receptionists for small businesses. 24/7 call answering, appointment booking, and lead capture.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
