import RootLayoutClient from "@/app/RootLayoutClient";
import { Orbitron } from "next/font/google";
import "./globals.css";

const display = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-display",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={display.variable}>
      <body className="min-h-screen funky-bg">
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
