"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

interface Book {
  id: number;
  title: string;
  author: string;
  status: string;
  rating: number | null;
}

export default function BookDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Book not found");
        return res.json();
      })
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load book.");
        setLoading(false);
      });
  }, [id]);

  async function markAsRead() {
    setUpdating(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/books/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "read" }),
        }
      );
      if (!res.ok) throw new Error("Failed to update");
      const updated = await res.json();
      setBook(updated);
    } catch {
      alert("Error updating book");
    } finally {
      setUpdating(false);
    }
  }

  async function deleteBook() {
    if (!confirm("Are you sure you want to delete this book?")) return;
    setDeleting(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/books/${id}`,
        {
          method: "DELETE",
        }
      );
      if (!res.ok) throw new Error("Failed to delete");
      router.push("/books");
    } catch {
      alert("Error deleting book");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <p className="p-8 text-gray-500">Loading...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;
  if (!book) return null;

  return (
    <div className="p-8 max-w-md mx-auto">
      <div className="flex justify-between items-center mb-6">
        <Link href="/books" className="text-blue-500 hover:underline">
          ← Back to Books
        </Link>
      </div>

      <div className="border rounded-lg p-6 shadow-md">
        <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
        <p className="text-gray-600 text-lg mb-4">{book.author}</p>

        <div className="mb-4">
          <span className="text-sm font-medium">Status: </span>
          <span className="text-blue-500">{book.status}</span>
        </div>

        {book.rating && (
          <div className="mb-6">
            <span className="text-sm font-medium">Rating: </span>
            <span className="text-yellow-500">{book.rating}/5</span>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          {book.status !== "read" && (
            <button
              onClick={markAsRead}
              disabled={updating}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
            >
              {updating ? "Updating..." : "Mark as Read"}
            </button>
          )}

          <button
            onClick={deleteBook}
            disabled={deleting}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete Book"}
          </button>
        </div>
      </div>
    </div>
  );
}