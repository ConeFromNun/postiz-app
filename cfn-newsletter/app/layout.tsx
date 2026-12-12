import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Come From Nothing Newsletter",
  description:
    "Join our inner circle. Choose your path to stay connected with the latest updates tailored to you.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Freckle+Face&family=Lacquer&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
