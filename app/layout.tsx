import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bushra Waqar | Engineering · Technology · Innovation",
  description:
    "The portfolio of Bushra Waqar, an aspiring engineering student and competitive martial artist from Karachi, Pakistan.",
  openGraph: {
    title: "Bushra Waqar | Engineering · Technology · Innovation",
    description: "Building ideas. Engineering possibilities.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111015",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
