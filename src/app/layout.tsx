import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0a0b',
};

export const metadata: Metadata = {
  title: 'Garv Vaidya — Systems, Cloud & Applied AI',
  description:
    'Designing deterministic execution sandboxes, low-latency storage engines, and fault-tolerant orchestration planes. Creator of Lucid-CI, Ares, Leviathan, SyncNote, and Kestrel.',
  keywords: [
    'Garv Vaidya',
    'kleeeoss',
    'Systems Engineer',
    'Cloud Infrastructure',
    'Applied AI',
    'Distributed Systems',
    'Lucid-CI',
    'Ares',
    'Leviathan',
    'SyncNote',
    'Kestrel',
    'gVisor',
    'gRPC',
    'HNSW',
    'Kubernetes',
    'PostgreSQL RLS',
    'FastAPI',
  ],
  authors: [{ name: 'Garv Vaidya', url: 'https://github.com/kleeeoss' }],
  creator: 'Garv Vaidya',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://garvvaidya.vercel.app',
    title: 'Garv Vaidya — Systems, Cloud & Applied AI',
    description:
      'Designing deterministic execution sandboxes, low-latency storage engines, and fault-tolerant orchestration planes.',
    siteName: 'Garv Vaidya',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Garv Vaidya — Systems, Cloud & Applied AI',
    description:
      'Deterministic sandboxes (gVisor), distributed gRPC/HNSW vector search, durable DAG orchestration, and RLS multi-tenant sync.',
    creator: '@Garv_Vaidya',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans bg-[#0a0a0b] text-[#ededef] min-h-screen antialiased selection:bg-[#ededef]/15 selection:text-[#ededef]`}
      >
        {children}
      </body>
    </html>
  );
}
