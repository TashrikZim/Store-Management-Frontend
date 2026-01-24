import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// 1. DELETE the Navbar import
 import Navbar from "@/components/navbar"; 
import { Toaster } from 'react-hot-toast'; // (Optional) Keep this for your notification popups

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
        
        {/* 2. NAVBAR IS REMOVED FROM HERE */}
        {/* It is now inside app/dashboard/layout.tsx */}
        
        {/* 3. Keep the Toaster here so notifications work everywhere */}
        <Toaster position="top-right" />

        <main>
          {children}
        </main>
      </body>
    </html>
  );
}