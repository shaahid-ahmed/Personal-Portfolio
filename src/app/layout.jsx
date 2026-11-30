import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { data } from '@/data/content';

// Variable fonts, self-hosted at build time, so every weight in use is real.
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = `${data.personal.name} | Portfolio`;
const description = data.personal.tagline;

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', siteName: data.personal.name },
  twitter: { card: 'summary', title, description },
};

export const viewport = {
  themeColor: '#F4F7F8',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="font-body antialiased">
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar githubUrl={data.personal.github} />
        {children}
      </body>
    </html>
  );
}
