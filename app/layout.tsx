import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Metalloenzyme Atlas',
  description:
    'Explore the structure, function, and applications of metalloenzymes across biology and biotechnology.',
  openGraph: {
    title: 'Metalloenzyme Atlas',
    description:
      'Interactive portal on metalloenzyme chemistry, mechanisms, and applied research frontiers.',
    url: 'https://agentic-9e793130.vercel.app',
    siteName: 'Metalloenzyme Atlas',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Metalloenzyme Atlas Visualization'
      }
    ],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Metalloenzyme Atlas',
    description:
      'Interactive portal on metalloenzyme chemistry, mechanisms, and applied research frontiers.'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
