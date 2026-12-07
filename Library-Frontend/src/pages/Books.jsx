import { useEffect, useState } from "react";
import { getAllBooks, deleteBook } from "../services/bookService";

function Books() {

    const [books, setBooks] = useState([]);

    const loadBooks = async () => {
        const data = await getAllBooks();
        setBooks(data);
    };

    useEffect(() => {
        let cancelled = false;
        getAllBooks()
            .then((data) => {
                if (!cancelled) {
                    setBooks(data);
                }
            })
            .catch((err) => {
                console.error("Failed to load books:", err);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    const handleDelete = async (id) => {
        await deleteBook(id);
        loadBooks();
    };

    return (
        <div className="min-h-screen bg-[#E5ECE6] px-4 py-8 text-[#293C32] sm:px-6">

            <div className="mx-auto max-w-7xl">
            <h1 className="mb-6 text-center text-3xl font-bold text-[#18382B]">Library Books</h1>

            {books.map((book) => (
                <div key={book.id} className="mx-auto mb-4 max-w-2xl rounded-xl border border-[#9DAFA2] bg-[#F1F4F0] p-5 shadow-[0_8px_22px_rgba(24,56,43,0.09)]">

                    <h3 className="text-xl font-bold text-[#18382B]">{book.title}</h3>

                    <p className="text-[#293C32]">Author: {book.author}</p>

                    <p className="text-[#293C32]">ISBN: {book.isbn}</p>

                    <button
                        onClick={() => handleDelete(book.id)}
                        className="mt-4 px-4 py-2 rounded-lg border border-[#84221D] bg-[#A62F27] text-white font-semibold hover:bg-[#84221D] transition shadow-sm"
                    >
                        Delete
                    </button>

                </div>
            ))}

            </div>
        </div>
    );
}

export default Books;