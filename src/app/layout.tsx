
import { AosInit } from "./_components/aos-init";
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
        <AosInit />
      </body>
    </html>
  );
}
