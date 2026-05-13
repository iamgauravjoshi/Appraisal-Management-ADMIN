import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';
import '../styles/pn-appraisal.scss';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'PNAppraisal — Enterprise HR Appraisal Management',
  description:
    'PNAppraisal helps HR administrators create, monitor, and close performance appraisal cycles with full lifecycle management and analytics.',
  icons: { icon: [{ url: '/favicon.ico', type: 'image/x-icon' }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}
</body>
    </html>
  );
}