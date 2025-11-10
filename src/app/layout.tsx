import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { FirebaseProvider } from "@/firebase/provider";
import { FontProvider } from "@/components/providers/font-provider";

export const metadata: Metadata = {
  title: "Career Compass AI",
  description:
    "Navigate your career path with confidence. Our AI-powered platform provides personalized guidance, from stream selection to career progression.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="font-sans antialiased">
        <FontProvider>
          <FirebaseProvider>
            {children}
            <Toaster />
          </FirebaseProvider>
        </FontProvider>
      </body>
    </html>
  );
}
