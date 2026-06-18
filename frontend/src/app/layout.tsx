import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nitin | Full Stack MERN Developer & Software Engineer',
  description: 'Portfolio of Nitin, a Computer Science Engineering graduate specializing in Full Stack MERN Development, AI integrations, and REST API architectures.',
  keywords: [
    'Nitin',
    'MERN Stack Developer',
    'Full Stack Developer',
    'Software Engineer',
    'React Developer',
    'Node.js Developer',
    'Java Developer',
    'AI Developer',
    'Associate Software Engineer'
  ],
  authors: [{ name: 'Nitin' }],
  creator: 'Nitin',
  robots: 'index, follow'
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark scroll-smooth`}>
      <body className="antialiased min-h-screen bg-[#09090b] text-[#f4f4f5]">
        {children}
      </body>
    </html>
  );
}
