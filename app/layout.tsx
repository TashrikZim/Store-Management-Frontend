import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PC Store Admin",
  description: "Lab Final Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Navbar sits here at the top, ONCE */}
        <Navbar /> 
        
        {/* Children is where page.tsx content loads */}
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}