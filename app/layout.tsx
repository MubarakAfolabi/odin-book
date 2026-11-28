import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  title: "Odin Book",
  description: "Share what you build. Follow who inspires you.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable}`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
