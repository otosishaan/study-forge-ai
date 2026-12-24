import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Study Forge AI | Study Smarter. Achieve More.',
    template: '%s | Study Forge AI',
  },

  description:
    'Study Forge AI is a free student learning platform with study tools, homework organization, notes, resources, and learning support to help students succeed.',

  applicationName: 'Study Forge AI',

  keywords: [
    'Study Forge AI',
    'free study tools',
    'student learning platform',
    'homework planner',
    'study planner',
    'student organization tools',
    'study notes',
    'study resources',
    'AI learning tools',
    'exam preparation',
    'student productivity',
  ],

  openGraph: {
    title: 'Study Forge AI | Study Smarter. Achieve More.',
    description:
      'Organize your schoolwork, manage your learning, and explore useful study tools with Study Forge AI.',
    siteName: 'Study Forge AI',
    type: 'website',
    locale: 'en_CA',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Study Forge AI | Study Smarter. Achieve More.',
    description:
      'Your free student learning and study organization platform.',
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const savedTheme = localStorage.getItem('study-forge-theme');
                document.documentElement.dataset.theme =
                  savedTheme === 'dark' ? 'dark' : 'light';
              } catch (error) {
                document.documentElement.dataset.theme = 'light';
              }
            `,
          }}
        />
      </head>

      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}