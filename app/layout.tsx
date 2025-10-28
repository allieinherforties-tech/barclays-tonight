import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Barclays Tonight | Barclays Center Events',
  description: 'Your guide to upcoming events at Barclays Center in Brooklyn, NY. Find concerts, sports games, and family events.',
  keywords: 'Barclays Center, Brooklyn events, concerts, sports, Nets, Liberty',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
