import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import { Toaster } from "@/components/ui/Toaster";
import { SITE } from "@/content/site";
import { AuthProvider } from "@/providers/AuthProvider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: SITE.fullName, template: `%s · ${SITE.fullName}` },
  description: SITE.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fraunces.variable} h-full antialiased`}>
      <body>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
