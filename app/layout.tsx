import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3D Viewer",
  description: "A web-based 3D model viewer built with Next.js and Three.js.",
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
