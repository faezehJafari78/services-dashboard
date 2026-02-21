import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/toaster";
import Providers from "@/app/providers";

export const metadata: Metadata = {
  title: "پنل مدیریت ابر",
  description: "داشبورد مدیریت خدمات ابری",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700&family=Inter:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <title>ابر سفید</title>
      </head>
      <body className={cn("min-h-screen bg-background font-body antialiased")}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Providers>
              {children}
              <Toaster />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
