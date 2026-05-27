"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Book {
  id: number;
  title: string;
  author: string;
  status: string;
  rating: number | null;
}

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/books`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load books. Is the backend running?");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="p-8 text-gray-500">Loading books...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Books</h1>
        <Link
          href="/books/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Book
        </Link>
      </div>

      {books.length === 0 ? (
        <p className="text-gray-500">No books yet. Add your first one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {books.map((book) => (
            <Link href={`/books/${book.id}`} key={book.id}>
              <div className="border rounded-lg p-4 hover:shadow-md cursor-pointer">
                <h2 className="text-xl font-semibold">{book.title}</h2>
                <p className="text-gray-600">{book.author}</p>
                <p className="text-sm mt-2 text-blue-500">{book.status}</p>
                {book.rating && (
                  <p className="text-sm text-yellow-500">Rating: {book.rating}/5</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}