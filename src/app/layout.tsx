import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "OLMPH Docs", template: "%s | OLMPH Docs" },
  description: "Official technical documentation for the OLMPH parish digital platform — codebase guides, API references, and architectural overviews.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-gray-900 antialiased`}>
        <Header />
        <div className="max-w-[1400px] mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
