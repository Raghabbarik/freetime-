import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "SkillSwipe — Trusted Part-Time Jobs in India",
  description: "Find verified part-time jobs near you. Swipe, match, and chat with trusted employers. Anti-scam verified platform for students and gig workers in India.",
  keywords: "part time jobs india, student jobs, gig economy, job matching app, verified employers, anti scam jobs",
  openGraph: {
    title: "SkillSwipe — Trusted Part-Time Jobs in India",
    description: "Swipe right on your next opportunity. Anti-scam verified jobs for students.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="app-container">
          {children}
        </div>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#1E1E2E',
              color: '#F0F0FF',
              border: '1px solid rgba(108,99,255,0.2)',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: {
              iconTheme: {
                primary: '#6BCB77',
                secondary: '#1E1E2E',
              },
            },
            error: {
              iconTheme: {
                primary: '#FF6B6B',
                secondary: '#1E1E2E',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
