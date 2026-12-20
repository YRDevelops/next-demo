import './globals.css';

export const metadata = {
  title: 'Next.js SSR Demo · BitsRezzo Lab',
  description: 'Server-rendered Next.js app with API routes deployed on BitsDeploy rootless Docker Compose.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
