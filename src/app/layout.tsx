import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ai-webinar',
  description:
    'A web presentation for sales and account teams explaining how Symfa uses AI to deliver software faster and safer.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
