import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IntentVault Labs - MEV Elimination Infrastructure',
  description: 'Threshold encryption + Byzantine consensus for private, cross-chain intent settlement. Eliminate MEV, recover value for users.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white font-sans">{children}</body>
    </html>
  );
}
