
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Study Forge AI | Your Personal Learning Platform',
    template: '%s | Study Forge AI',
  },
  description:
    'Study Forge AI helps students organize their schoolwork, understand difficult topics, create study materials, and reach their academic goals.',
  applicationName: 'Study Forge AI',
  keywords: [
    'Study Forge AI',
    'AI study platform',
    'student planner',
    'study tools',
    'AI learning assistant',
  ],
  openGraph: {
    title: 'Study Forge AI',
    description: 'Your personal AI-powered learning and study platform.',
    siteName: 'Study Forge AI',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
