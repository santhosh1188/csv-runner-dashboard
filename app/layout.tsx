import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CSV Runner Dashboard',
  description: 'Visualize running data from CSV',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}