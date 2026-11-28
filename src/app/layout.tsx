import type { Metadata } from 'next';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import ScrollToTop from '@/components/ScrollToTop';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://hamenath.online'),
  title: {
    default: 'Hamenath B | MERN Stack Developer',
    template: '%s | Hamenath B',
  },
  description:
    'Hamenath B is a MERN Stack Developer specializing in MongoDB, Express.js, React, Node.js, Next.js, and AI-powered web applications.',
  keywords: [
    'Hamenath B',
    'MERN Stack Developer',
    'MongoDB',
    'Express.js',
    'React Developer',
    'Node.js Developer',
    'Next.js Developer',
    'Full Stack Developer',
  ],
  authors: [{ name: 'Hamenath B', url: 'https://hamenath.online' }],
  creator: 'Hamenath B',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://hamenath.online',
    title: 'Hamenath B | MERN Stack Developer',
    description: 'Official Portfolio of Hamenath B — MERN Stack Developer',
    siteName: 'Hamenath B Portfolio',
    images: [
      {
        url: 'https://hamenath.online/images/profile.jpg',
        width: 1200,
        height: 630,
        alt: 'Hamenath B - MERN Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hamenath B | MERN Stack Developer',
    description: 'Official Portfolio of Hamenath B — MERN Stack Developer',
    creator: '@hamenath',
    images: ['https://hamenath.online/images/profile.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    'name': 'Hamenath B',
    'url': 'https://hamenath.online',
    'jobTitle': 'MERN Stack Developer',
    'image': 'https://hamenath.online/images/profile.jpg',
    'sameAs': [
      'https://github.com/Hamenath',
      'https://www.linkedin.com/in/hamenathbdesigner',
      'https://x.com/HamenathOffi',
      'https://www.instagram.com/editor_ak._?igsh=MXI0MmlhajI1YWRvNg=='
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <div className="noise-overlay" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <Navbar />
          {children}
          <ScrollToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
