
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

        <div className="min-h-screen bg-[#E5ECE6] text-[#293C32]">

            {/* HEADER */}

            <header className="bg-[#18382B] text-white px-6 py-5 shadow-[0_10px_28px_rgba(24,56,43,0.24)]">

                <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 text-center md:min-h-14">

                    <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
                        <img
                            src="https://assets.findmycollege.com/FMC_IMAGES/34133/logo.png"
                            alt="College logo"
                            className="h-14 w-14 rounded-xl border border-[#8FA99A] bg-[#F8FAF7] p-1.5 object-contain shadow-sm"
                        />
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold">
                                Library Management System
                            </h1>

                            <p className="text-[#DCE9DE] mt-1">
                                Member Dashboard
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 sm:flex-row md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2">

                        <span>
                            Welcome, {user?.name || user?.email || "Member"}
                        </span>

                        <button
                            onClick={handleLogout}
                            className="border border-[#F0A79B] bg-[#A62F27] text-white hover:bg-[#84221D] px-4 py-2 rounded-lg font-semibold shadow-sm transition"
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </header>

            {/* NAVIGATION */}

            <nav className="bg-[#D5E2D8] border-b border-[#9DAFA2] shadow-sm px-6 py-4">

                <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4">

                    <button
                        onClick={() => setActiveSection("books")}
                        className={`px-5 py-2 rounded-lg font-medium transition ${
                            activeSection === "books"
                                ? "bg-[#234B3A] text-white shadow-md"
                                : "bg-[#DCEBF5] text-[#18394D] border border-[#78A8BF] hover:bg-[#C4DFEC]"
                        }`}
                    >
                        Browse Books
                    </button>

                    <button
                        onClick={() => setActiveSection("my-books")}
                        className={`px-5 py-2 rounded-lg font-medium transition ${
                            activeSection === "my-books"
                                ? "bg-[#234B3A] text-white shadow-md"
                                : "bg-[#DCEBF5] text-[#18394D] border border-[#78A8BF] hover:bg-[#C4DFEC]"
                        }`}
                    >
                        My Borrowing Records
                    </button>

                </div>

            </nav>

            <main className="mx-auto w-full max-w-7xl p-4 sm:p-6">

                {/* ==============================
                    BOOK SECTION
                ============================== */}

                {activeSection === "books" && (

                    <section>

                        <h2 className="text-2xl font-bold text-[#18382B] mb-6">
                            Available Books
                        </h2>

                        {/* SEARCH */}

                        <div className="flex flex-wrap gap-3 mb-6">

                            <div className="flex flex-col gap-2 min-w-40">
                                <label className="text-sm font-semibold text-[#293C32]" htmlFor="member-search-type">Search by</label>
                                <select
                                    id="member-search-type"
                                    value={searchType}
                                    onChange={(e) => setSearchType(e.target.value)}
                                    className="border border-[#9DAFA2] rounded-lg p-3 bg-[#F8FAF7] text-[#293C32] focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                                >
                                    <option value="title">Title</option>
                                    <option value="author">Author</option>
                                    <option value="category">Category</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2 flex-1 min-w-48">
                                <label className="text-sm font-semibold text-[#293C32]" htmlFor="member-book-search">Search books</label>
                                <input
                                    id="member-book-search"
                                    type="text"
                                    placeholder="Search by title, author or category"
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    className="border border-[#9DAFA2] rounded-lg p-3 flex-1 min-w-48 bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                                />
                            </div>

                        </div>

                        {/* DUE DATE */}

                        <div className="bg-[#F1F4F0] border border-[#9DAFA2] p-5 rounded-xl shadow-[0_8px_22px_rgba(24,56,43,0.09)] mb-6">

                            <label className="block text-sm font-semibold text-[#293C32] mb-2" htmlFor="member-due-date">
                                Select Due Date
                            </label>

                            <input
                                type="date"
                                id="member-due-date"
                                min={today}
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                className="border border-[#9DAFA2] rounded-lg p-3 bg-[#F8FAF7] text-[#293C32] focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                            />

                            <p className="text-sm text-[#52655A] mt-2">
                                Select the date by which you plan to return the book.
                            </p>

                        </div>

                        {/* BOOK LIST */}

                        {books.length === 0 ? (

                            <div className="bg-[#F1F4F0] border border-[#9DAFA2] p-8 rounded-xl text-center text-[#52655A]">
                                No books found.
                            </div>

                        ) : (

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                                {books.map((book) => (

                                    <div
                                        key={book.id}
                                        className="bg-[#F1F4F0] rounded-xl shadow-[0_8px_22px_rgba(24,56,43,0.09)] p-6 border border-[#9DAFA2] hover:bg-[#E7F0E8] hover:shadow-[0_14px_28px_rgba(24,56,43,0.16)] transition"
                                    >

                                        <h3 className="text-xl font-bold text-[#18382B] mb-2">
                                            {book.title}
                                        </h3>

                                        <p className="text-[#293C32]">
                                            <strong>Author:</strong> {book.author}
                                        </p>

                                        <p className="text-[#293C32]">
                                            <strong>ISBN:</strong> {book.isbn}
                                        </p>

                                        <p className="text-[#293C32]">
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
                                            className="w-full mt-5 bg-[#234B3A] text-white py-2 rounded-lg hover:bg-[#173526] disabled:bg-[#74877A] disabled:cursor-not-allowed font-semibold shadow-sm transition"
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

                        <h2 className="text-2xl font-bold text-[#18382B] mb-6">
                            My Borrowing Records
                        </h2>

                        {borrowRecords.length === 0 ? (

                            <div className="bg-[#F1F4F0] border border-[#9DAFA2] p-8 rounded-xl text-center text-[#52655A]">
                                You have no borrowing records.
                            </div>

                        ) : (

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {borrowRecords.map((record) => (

                                    <div
                                        key={record.id}
                                        className="bg-[#F1F4F0] rounded-xl shadow-[0_8px_22px_rgba(24,56,43,0.09)] p-6 border border-[#9DAFA2]"
                                    >

                                        <h3 className="text-xl font-bold text-[#18382B] mb-3">
                                            {record.book?.title || "Book"}
                                        </h3>

                                        <p className="text-[#293C32] mb-2">
                                            <strong>Borrow Date:</strong>{" "}
                                            {record.borrowDate}
                                        </p>

                                        <p className="text-[#293C32] mb-2">
                                            <strong>Due Date:</strong>{" "}
                                            {record.dueDate}
                                        </p>

                                        <p className="text-[#293C32] mb-2">
                                            <strong>Return Date:</strong>{" "}
                                            {record.returnDate || "Not returned"}
                                        </p>

                                        <p className="text-[#293C32] mb-2">
                                            <strong>Status:</strong>{" "}
                                            {record.status}
                                        </p>

                                        <p className="text-[#293C32] mb-2">
                                            <strong>Fine:</strong>{" "}
                                            ₹{record.fineAmount ?? 0}
                                        </p>

                                        <p className="text-[#293C32] mb-4">
                                            <strong>Fine Payment:</strong>{" "}
                                            {record.finePaymentStatus || "N/A"}
                                        </p>

                                        {record.status !== "Returned" && (

                                            <button
                                                onClick={() => returnBook(record.id)}
                                                className="w-full bg-[#234B3A] text-white py-2 rounded-lg hover:bg-[#173526] font-semibold shadow-sm transition"
                                            >
                                                Return Book
                                            </button>

                                        )}

                                        {record.status === "Returned" &&
                                            Number(record.fineAmount) > 0 &&
                                            record.finePaymentStatus !== "PAID" && (

                                            <button
                                                onClick={() => payFine(record.id)}
                                                className="w-full bg-[#BC5B16] text-white py-2 rounded-lg hover:bg-[#98470F] font-semibold shadow-sm transition"
                                            >
                                                Pay Fine
                                            </button>

                                        )}

                                        {record.finePaymentStatus === "PAID" && (

                                            <p className="text-[#173526] font-bold text-center">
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
