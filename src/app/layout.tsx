import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KeDe's Mega Burger | Philippines' Biggest Burgers",
  description:
    "Juicy 300g patties, fresh ingredients daily. Now franchising across Luzon, Visayas & Mindanao. Order online or start your own KeDe's franchise today.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
