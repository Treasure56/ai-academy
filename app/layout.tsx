import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { LightboxProvider } from "@/components/lightbox";
import { themeScript } from "@/components/theme-toggle";
import { site } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | AI content studio and class`,
  description: site.description,
  openGraph: {
    title: `${site.name} | AI content studio and class`,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Applies the saved or device theme before the first paint, so there's no flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <SmoothScroll />
        <LightboxProvider>{children}</LightboxProvider>
      </body>
    </html>
  );
}
