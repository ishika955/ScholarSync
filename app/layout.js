import './globals.css';

export const metadata = {
  title: 'ScholarSync — Find Scholarships That Match You',
  description: 'AI-powered scholarship discovery platform for students.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
