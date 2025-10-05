// src/app/layout.tsx

// Assuming you have imports for your fonts like this:
import { GeistSans } from 'geist/font/sans'; // Example Geist font
import { GeistMono } from 'geist/font/mono'; // Example Geist font
// ... other imports
import './globals.css'; // ✨ BU SATIR KRİTİK!
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        // ✨ THE FIX: Tell React to ignore the class name hash mismatch
        suppressHydrationWarning={true} 
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}