export const metadata = {
  title: 'BSG Digital Platform',
  description: 'Building Services Group - Engineering Excellence',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}