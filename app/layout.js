import './globals.css';

export const metadata = {
  title: 'ScholarPath — Scholarships for Nigerian & African Students',
  description: 'Find scholarships, IELTS tips, visa guides, free courses, and student finance advice. The complete study abroad companion for Nigerians and Africans.',
  keywords: 'scholarships Nigeria, scholarships Africa, IELTS prep Nigeria, student visa Nigeria, fully funded scholarships',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        {/* ADSENSE: paste your script tag here after Google approves your site */}
      </head>
      <body>{children}</body>
    </html>
  );
}
