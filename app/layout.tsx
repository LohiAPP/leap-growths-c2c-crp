import React from 'react';

export const metadata = {
  title: 'C2C-CRP Self-Analysis & Feedback — LEAP Growths Academy',
  description: "Corporate Readiness Assessment Platform",
  icons: {
    icon: "/api/favicon",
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
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{
          __html: `
          :root {
            --teal: #2cb1bc;
            --teal-dark: #0F4C81;
            --teal-light: #E0F4F7;
            --gold: #C8960C; --gold-lt: #F0C040; --gold-bg: #FEF8E7;
            --w1: #6C3483; --w1-bg: #F9F0FF; --w1-light: #D7BDE2;
            --w2: #117A8B; --w2-bg: #EAF4FB; --w2-light: #AED6F1;
            --w3: #C0392B; --w3-bg: #FEF0EF; --w3-light: #F5B7B1;
            --w4: #1E8449; --w4-bg: #EAFAF1; --w4-light: #A9DFBF;
            --dark: #0F172A; --text: #334155; --muted: #64748B;
            --border: #E2E8F0; --bg: #F8FAFC; --white: #FFFFFF;
            --radius: 12px; --radius-lg: 20px;
          }
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: var(--bg);
            color: var(--text);
            line-height: 1.6;
          }
          .site-header {
            background: linear-gradient(135deg, #0F4C81 0%, #082F52 100%) !important;
          }
          .btn-primary, button.btn-gold {
            transition: all 0.2s ease-in-out;
          }
          .btn-primary:hover, button.btn-gold:hover {
            transform: translateY(-1px);
            opacity: 0.95;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }
          input, textarea, select {
            font-family: inherit !important;
          }
        `}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
