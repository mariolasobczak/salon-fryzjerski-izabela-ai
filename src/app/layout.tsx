import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Zakład Fryzjerski Izabela | Profesjonalne Koloryzacje i SPA w Łowiczu',
  description:
    'Zaufaj doświadczeniu od 2018 roku. Specjalizujemy się w zaawansowanych koloryzacjach (Sombre, Ombre), keratynowym prostowaniu oraz trychologicznym SPA dla włosów.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="dark">
      <body className={`${outfit.variable} ${inter.variable} antialiased bg-background text-foreground font-sans`}>
        {children}
      </body>
    </html>
  );
}
