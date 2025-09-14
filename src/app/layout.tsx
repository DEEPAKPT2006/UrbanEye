import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Urbanist } from 'next/font/google';

export const metadata: Metadata = {
  title: 'CivicReport',
  description: 'Report and track civic issues in your community.',
};

const urbanist = Urbanist({ subsets: ['latin'], variable: '--font-urbanist' });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${urbanist.variable} dark`} style={{ colorScheme: 'dark' }} suppressHydrationWarning>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
