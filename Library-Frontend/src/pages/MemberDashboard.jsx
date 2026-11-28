
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../auth/AuthContext";

export default function MemberDashboard() {

    const { user, logout } = useAuth();

    // ==============================
    // STATES
    // ==============================

    const [books, setBooks] = useState([]);
    const [borrowRecords, setBorrowRecords] = useState([]);

    const [activeSection, setActiveSection] = useState("books");

    const [searchText, setSearchText] = useState("");
    const [searchType, setSearchType] = useState("title");

    const [dueDate, setDueDate] = useState("");

    const [loading, setLoading] = useState(false);

    // Today's date for minimum due date
    const localToday = new Date();
    localToday.setMinutes(localToday.getMinutes() - localToday.getTimezoneOffset());
    const today = localToday.toISOString().slice(0, 10);

    // ==============================
    // FETCH BOOKS
    // ==============================

    const fetchBooks = async () => {

        try {

            const response = await api.get("/books");

            setBooks(response.data);

        } catch (error) {

            console.error("Fetch books error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to load books"
            );
        }
    };

    // ==============================
    // SEARCH BOOKS
    // ==============================

    const searchBooks = async () => {

        if (!searchText.trim()) {
            await fetchBooks();
            return;
        }

        try {

            const response = await api.get(
                `/books/search?type=${searchType}&query=${encodeURIComponent(searchText)}`
            );

            setBooks(response.data);

        } catch (error) {

            console.error("Search books error:", error);
        }
    };

    // ==============================
    // FETCH MY BORROW RECORDS
    // ==============================

    const fetchMyBorrowRecords = async () => {

        try {

            const response = await api.get("/borrow/my");

            setBorrowRecords(response.data);

        } catch (error) {

            console.error("Fetch my borrow records error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to load your borrowing records"
            );
        }
    };

    // ==============================
    // BORROW BOOK
    // ==============================

    const borrowBook = async (bookId) => {

        if (!dueDate) {
            alert("Please select a due date");
            return;
        }

        if (dueDate < today) {
            alert("Due date cannot be in the past");
            return;
        }

        try {

            setLoading(true);

            await api.post(
                "/borrow",
                null,
                {
                    params: {
                        bookId,
                        dueDate
                    }
                }
            );

            alert("Book borrowed successfully!");

            setDueDate("");

            await fetchBooks();
            await fetchMyBorrowRecords();

        } catch (error) {

            console.error("Borrow book error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to borrow book"
            );

        } finally {

            setLoading(false);
        }
    };

    // ==============================
    // RETURN BOOK
    // ==============================

    const returnBook = async (id) => {

        if (!window.confirm("Are you sure you want to return this book?")) {
            return;
        }

        try {

            await api.put(`/borrow/${id}/return`);

            alert("Book returned successfully!");

            await fetchMyBorrowRecords();
            await fetchBooks();

        } catch (error) {

            console.error("Return book error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to return book"
            );
        }
    };

    // ==============================
    // PAY FINE
    // ==============================

    const payFine = async (id) => {

        if (!window.confirm("Do you want to pay this fine?")) {
            return;
        }

        try {

            await api.put(`/borrow/${id}/pay-fine`);

            alert("Fine payment successful!");

            await fetchMyBorrowRecords();

        } catch (error) {

            console.error("Pay fine error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to pay fine"
            );
        }
    };

    // ==============================
    // INITIAL LOADING
    // ==============================

    useEffect(() => {

        fetchBooks();

    }, []);

    // ==============================
    // SEARCH EFFECT
    // ==============================

    useEffect(() => {

        const delay = setTimeout(() => {
            searchBooks();
        }, 400);

        return () => clearTimeout(delay);

    }, [searchText, searchType]);

    // ==============================
    // BORROW RECORDS EFFECT
    // ==============================

    useEffect(() => {

        if (activeSection === "my-books") {
            fetchMyBorrowRecords();
        }

    }, [activeSection]);

    // ==============================
    // LOGOUT
    // ==============================

    const handleLogout = () => {

        logout();

        window.location.href = "/login";
    };

    // ==============================
    // UI
    // ==============================

    return (

        <div className="min-h-screen bg-gray-100">

            {/* HEADER */}

            <header className="bg-indigo-700 text-white px-6 py-5 shadow">

                <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">

                    <div>
                        <h1 className="text-2xl font-bold">
                            Library Management System
                        </h1>

                        <p className="text-indigo-200 mt-1">
                            Member Dashboard
                        </p>
                    </div>

                    <div className="flex items-center gap-4">

                        <span>
                            Welcome, {user?.name || user?.email || "Member"}
                        </span>

                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </header>

            {/* NAVIGATION */}

            <nav className="bg-white shadow-sm px-6 py-4">

                <div className="max-w-7xl mx-auto flex gap-4 flex-wrap">

                    <button
                        onClick={() => setActiveSection("books")}
                        className={`px-5 py-2 rounded-lg font-medium ${
                            activeSection === "books"
                                ? "bg-indigo-600 text-white"
                                : "bg-gray-200 hover:bg-gray-300"
                        }`}
                    >
                        Browse Books
                    </button>

                    <button
                        onClick={() => setActiveSection("my-books")}
                        className={`px-5 py-2 rounded-lg font-medium ${
                            activeSection === "my-books"
                                ? "bg-indigo-600 text-white"
                                : "bg-gray-200 hover:bg-gray-300"
                        }`}
                    >
                        My Borrowing Records
                    </button>

                </div>

            </nav>

            <main className="max-w-7xl mx-auto p-6">

                {/* ==============================
                    BOOK SECTION
                ============================== */}

                {activeSection === "books" && (

                    <section>

                        <h2 className="text-2xl font-bold mb-6">
                            Available Books
                        </h2>

                        {/* SEARCH */}

                        <div className="flex flex-wrap gap-3 mb-6">

                            <select
                                value={searchType}
                                onChange={(e) => setSearchType(e.target.value)}
                                className="border rounded-lg p-3 bg-white"
                            >
                                <option value="title">Title</option>
                                <option value="author">Author</option>
                                <option value="category">Category</option>
                            </select>

                            <input
                                type="text"
                                placeholder="Search books..."
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                className="border rounded-lg p-3 flex-1 min-w-48"
                            />

                        </div>

                        {/* DUE DATE */}

                        <div className="bg-white p-5 rounded-xl shadow-sm mb-6">

                            <label className="block font-semibold mb-2">
                                Select Due Date
                            </label>

                            <input
                                type="date"
                                min={today}
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                className="border rounded-lg p-3"
                            />

                            <p className="text-sm text-gray-500 mt-2">
                                Select the date by which you plan to return the book.
                            </p>

                        </div>

                        {/* BOOK LIST */}

                        {books.length === 0 ? (

                            <div className="bg-white p-8 rounded-xl text-center text-gray-500">
                                No books found.
                            </div>

                        ) : (

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                                {books.map((book) => (

                                    <div
                                        key={book.id}
                                        className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition"
                                    >

                                        <h3 className="text-xl font-bold text-indigo-700 mb-2">
                                            {book.title}
                                        </h3>

                                        <p className="text-gray-600">
                                            <strong>Author:</strong> {book.author}
                                        </p>

                                        <p className="text-gray-600">
                                            <strong>ISBN:</strong> {book.isbn}
                                        </p>

                                        <p className="text-gray-600">
                                            <strong>Category:</strong> {book.category}
                                        </p>

                                        <p className="mt-3 font-semibold">
                                            Available Copies: {book.available}
                                        </p>

                                        <button
                                            onClick={() => borrowBook(book.id)}
                                            disabled={
                                                loading ||
                                                book.available <= 0
                                            }
                                            className="w-full mt-5 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                        >
                                            {book.available <= 0
                                                ? "Not Available"
                                                : "Borrow Book"}
                                        </button>

                                    </div>

                                ))}

                            </div>

                        )}

                    </section>

                )}

                {/* ==============================
                    MY BORROWING RECORDS
                ============================== */}

                {activeSection === "my-books" && (

                    <section>

                        <h2 className="text-2xl font-bold mb-6">
                            My Borrowing Records
                        </h2>

                        {borrowRecords.length === 0 ? (

                            <div className="bg-white p-8 rounded-xl text-center text-gray-500">
                                You have no borrowing records.
                            </div>

                        ) : (

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {borrowRecords.map((record) => (

                                    <div
                                        key={record.id}
                                        className="bg-white rounded-xl shadow-sm p-6 border"
                                    >

                                        <h3 className="text-xl font-bold text-indigo-700 mb-3">
                                            {record.book?.title || "Book"}
                                        </h3>

                                        <p className="text-gray-600 mb-2">
                                            <strong>Borrow Date:</strong>{" "}
                                            {record.borrowDate}
                                        </p>

                                        <p className="text-gray-600 mb-2">
                                            <strong>Due Date:</strong>{" "}
                                            {record.dueDate}
                                        </p>

                                        <p className="text-gray-600 mb-2">
                                            <strong>Return Date:</strong>{" "}
                                            {record.returnDate || "Not returned"}
                                        </p>

                                        <p className="text-gray-600 mb-2">
                                            <strong>Status:</strong>{" "}
                                            {record.status}
                                        </p>

                                        <p className="text-gray-600 mb-2">
                                            <strong>Fine:</strong>{" "}
                                            ₹{record.fineAmount ?? 0}
                                        </p>

                                        <p className="text-gray-600 mb-4">
                                            <strong>Fine Payment:</strong>{" "}
                                            {record.finePaymentStatus || "N/A"}
                                        </p>

                                        {record.status !== "Returned" && (

                                            <button
                                                onClick={() => returnBook(record.id)}
                                                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                                            >
                                                Return Book
                                            </button>

                                        )}

                                        {record.status === "Returned" &&
                                            Number(record.fineAmount) > 0 &&
                                            record.finePaymentStatus !== "PAID" && (

                                            <button
                                                onClick={() => payFine(record.id)}
                                                className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600"
                                            >
                                                Pay Fine
                                            </button>

                                        )}

                                        {record.finePaymentStatus === "PAID" && (

                                            <p className="text-green-600 font-semibold text-center">
                                                Fine Paid
                                            </p>

                                        )}

                                    </div>

                                ))}

                            </div>

                        )}

                    </section>

                )}

            </main>

        </div>
    );
}
