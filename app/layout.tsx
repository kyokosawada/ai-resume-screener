import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { HiringProvider } from "@/lib/hiring-store";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Resume Screener",
  description: "AI-powered candidate screening, skill matching, and interview question generation using Gemini.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <HiringProvider>
            <div className="min-h-screen bg-background">
              <Navbar />
              <div className="border-b bg-yellow-50 dark:bg-yellow-950 px-4 py-2 text-center text-sm text-yellow-800 dark:text-yellow-200">
                Demo mode — your uploads are processed in-memory and not stored. Data resets when you leave.
              </div>
              <main className="container mx-auto px-4 py-6">
                {children}
              </main>
            </div>
          </HiringProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
