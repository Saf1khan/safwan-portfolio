import type { Metadata } from "next";
import { existsSync } from "node:fs";
import localFont from "next/font/local";
import { preload } from "react-dom";
import "./globals.css";

const righteous = localFont({
  src: "./fonts/righteous.woff2",
  variable: "--righteous-family",
  display: "swap",
  weight: "400",
});

const hasCabinet = existsSync("public/cabinet-grotesk.woff2");

export const metadata: Metadata = {
  title: "Safwan Khan | Full-Stack & Frontend Engineer",
  description: "Portfolio of Safwan Khan, Full-Stack & Frontend Engineer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (hasCabinet) {
    preload("/cabinet-grotesk.woff2", {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
    });
  }

  return (
    <html lang="en" className={`h-full ${righteous.variable}`}>
      <head>
        {hasCabinet ? (
          <style>{`@font-face {
            font-family: "Cabinet Grotesk";
            src: url("/cabinet-grotesk.woff2") format("woff2");
            font-weight: 400 800;
            font-display: swap;
          }`}</style>
        ) : (
          <link
            href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@800,500,700,400&display=swap"
            rel="stylesheet"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-main text-sec font-cabinet antialiased selection:bg-accent selection:text-sec">
        {children}
      </body>
    </html>
  );
}
