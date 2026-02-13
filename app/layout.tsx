import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcos Moreno Gómez",
  description: "Welcome to my personal porftolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          @import url('https://fonts.googleapis.com/css2?family=TASA+Orbiter:wght@400..800&family=Victor+Mono:ital,wght@0,100..700;1,100..700&display=swap');
        </style>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
