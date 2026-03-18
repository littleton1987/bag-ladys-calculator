import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { TooltipProvider } from '@/components/ui/tooltip';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: "Bag Lady's Proposal Calculator",
  description: 'Instant event pricing for Nashville food truck catering',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <TooltipProvider>
          <header className="bg-[oklch(0.25_0.02_60)]">
            <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🚚</span>
                <div>
                  <h1 className="text-xl font-bold tracking-wider text-[oklch(0.93_0.01_85)]">BAG LADY&apos;S</h1>
                  <p className="text-xs text-primary font-medium">Proposal Calculator</p>
                </div>
              </div>
              <p className="text-xs text-[oklch(0.60_0.01_85)] hidden sm:block">Nashville&apos;s Premium Food Truck Catering</p>
            </div>
          </header>
          <main className="min-h-screen bg-background">{children}</main>
        </TooltipProvider>
      </body>
    </html>
  );
}
