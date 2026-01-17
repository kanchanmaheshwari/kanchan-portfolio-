import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kanchan Maheshwari | Data Analyst',
  description: 'Data Analyst specializing in SQL, Python, Tableau, and Power BI. Turning raw data into actionable insights.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}