import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// 1. ARCHIVO BLACK
const archivoBlack = localFont({
  src: './fonts/ArchivoBlack-Regular.ttf', 
  variable: '--font-display',
  display: 'swap',
});

// 2. MONTSERRAT
const montserrat = localFont({
  src: [
    { path: './fonts/Montserrat-Regular.ttf', weight: '400', style: 'normal' },
    { path: './fonts/Montserrat-Medium.ttf', weight: '500', style: 'normal' },
    { path: './fonts/Montserrat-Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Mboa Music | Le son du pays",
  description: "Plateforme de streaming camerounaise",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // On applique les variables ici
    <html lang="fr" className={`${archivoBlack.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}