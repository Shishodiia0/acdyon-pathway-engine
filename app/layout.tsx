import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AcdyOn — Academic Pathway Recommendation Engine',
  description:
    'Discover your ideal academic pathway. Get personalized recommendations for Certification Programs, DBA, PhD, or Honorary Doctorate based on your experience and career goals.',
  keywords: 'academic pathway, PhD recommendation, DBA, certification, career advice, AcdyOn',
  openGraph: {
    title: 'AcdyOn — Academic Pathway Recommendation Engine',
    description: 'Get personalized academic pathway recommendations powered by AI.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <nav className="navbar">
          <div className="container navbar-inner">
            <a href="/" className="navbar-logo">
              <div className="logo-icon">🎓</div>
              <span>AcdyOn</span>
            </a>
            <ul className="navbar-links">
              <li><a href="/">Get Recommendation</a></li>
              <li><a href="/submissions">View Submissions</a></li>
            </ul>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
