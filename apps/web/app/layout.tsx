import './globals.css';
import type { Metadata } from 'next';
import { Sidebar } from '../components/sidebar';

export const metadata: Metadata = {
  title: 'TEJJ Admin',
  description: 'TEJJ Operations Dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex h-screen overflow-hidden bg-navy-900">
        <Sidebar />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
