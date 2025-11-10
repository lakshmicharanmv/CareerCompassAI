'use client';

import { Poppins, Inter } from 'next/font/google';

const poppins = Poppins({
  weight: ['600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

const inter = Inter({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-inter',
});

export function FontProvider({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${poppins.variable} ${inter.variable} font-sans`}>
      {children}
    </div>
  );
}
