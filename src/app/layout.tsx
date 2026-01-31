import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner"; // Import Toaster

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ERP System",
  description: "Next.js Electron ERP Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      {/* 
         1. h-full: Ensures the app takes 100% height
         2. overflow-hidden: Prevents the window itself from scrolling. 
            We only want specific areas (like the table) to scroll.
      */}
      <body className={cn(inter.className, "h-full bg-background antialiased select-none overflow-hidden")}>
        {children}
        <Toaster richColors /> {/* Add Toaster component here */}
      </body>
    </html>
  );
}