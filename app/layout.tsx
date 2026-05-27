import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Book Tracker",
  description: "Track your books",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-blue-600 text-white px-8 py-4 flex gap-6">
          <Link href="/" className="font-bold text-lg">
            📚 Book Tracker
          </Link>
          <Link href="/books" className="hover:underline">
            My Books
          </Link>
          <Link href="/books/new" className="hover:underline">
            Add Book
          </Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}