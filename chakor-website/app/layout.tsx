import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Chakor — No-Code, All Speed",
  description:
    "We turn your vision into a fully functional app—fast, clean, and scalable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const typekitId = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT_ID;

  return (
    <html
      lang="en"
      className={`${inter.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        {typekitId ? (
          <link
            rel="stylesheet"
            href={`https://use.typekit.net/${typekitId}.css`}
          />
        ) : null}
      </head>
      <body className="min-h-full flex flex-col bg-white font-sans text-chakor-text">
        {children}
      </body>
    </html>
  );
}
