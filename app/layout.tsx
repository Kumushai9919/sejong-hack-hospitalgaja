import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HospitalGaja - 호스피탈가자",
  description: "B2B/B2G healthcare plugin for improving foreigner UX in Korean hospitals",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
