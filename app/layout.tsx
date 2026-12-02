import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DSK Kitchen Solutions — Authorised Dealer of Pradeep Stainless Kitchen',
  description:
    'Direct B2B supply of Pradeep stainless steel cookware, commercial induction systems, PUF milk boilers, and filter coffee brewers across 12 Tamil Nadu districts from Salem.',
  openGraph: {
    title: 'DSK Kitchen Solutions — Authorised Dealer of Pradeep Stainless Kitchen',
    description:
      'Direct B2B supply of Pradeep stainless steel cookware, commercial induction systems, PUF milk boilers, and filter coffee brewers across 12 Tamil Nadu districts from Salem.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DSK Kitchen Solutions — Authorised Dealer of Pradeep Stainless Kitchen',
    description:
      'Direct B2B supply of Pradeep stainless steel cookware, commercial induction systems, PUF milk boilers, and filter coffee brewers across 12 Tamil Nadu districts from Salem.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased min-h-screen"
      >
        {children}
      </body>
    </html>
  );
}
