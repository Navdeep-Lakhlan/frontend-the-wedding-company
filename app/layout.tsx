import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Test Your Knowledge - Quiz App",
  description: "Answer all questions to see your results",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

