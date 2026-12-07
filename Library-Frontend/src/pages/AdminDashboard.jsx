
import { useEffect, useState } from "react";

// Use this
import api from "../utils/api";

import Navbar from "../components/Navbar";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";
import MemberRegistrationForm from "../components/MemberRegistrationForm";
import MemberForm from "../components/MemberForm";
import MemberList from "../components/MemberList";
import BorrowForm from "../components/BorrowForm";
import BorrowList from "../components/BorrowList";


function LibraryDashboard() {

    // ==============================
    // BOOK STATES
    // ==============================

    const [members, setMembers] = useState([]);
    const [books, setBooks] = useState([]);

    const [showBooks, setShowBooks] = useState(true);
    const [showAddBook, setShowAddBook] = useState(false);
    const [showUpdate, setShowUpdate] = useState(false);

    // Search states

    const [searchText, setSearchText] = useState("");
    const [searchType, setSearchType] = useState("title");

    const [bookCount, setBookCount] = useState(0);

    // Add book states

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [isbn, setIsbn] = useState("");
    const [category, setCategory] = useState("");
    const [quantity, setQuantity] = useState("");


    // ==============================
    // ADD BOOK
    // ==============================

    const addBook = async () => {

        if (title === "" || author === "") {
            alert("Please enter book title and author");
            return;
        }

        const book = {
            title,
            author,
            isbn,
            category,
            quantity: Number(quantity)
        };

        try {

            const response = await api.post("/books", book);

            console.log(response.data);

            alert("Book added Successfully");

            await fetchBooks();
            await fetchBookCount();

            // Clear form

            setTitle("");
            setAuthor("");
            setIsbn("");
            setCategory("");
            setQuantity("");

            setShowAddBook(false);

        } catch (error) {

            console.error("Add book error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to add book"
            );
        }
    };


    // ==============================
    // UPDATE BOOK STATES
    // ==============================

    const [updateId, setUpdateId] = useState(null);

    const [updateTitle, setUpdateTitle] = useState("");
    const [updateAuthor, setUpdateAuthor] = useState("");
    const [updateIsbn, setUpdateIsbn] = useState("");
    const [updateCategory, setUpdateCategory] = useState("");
    const [updateQuantity, setUpdateQuantity] = useState("");


    // Open update form

    const openUpdateForm = (book) => {

        setUpdateId(book.id);

        setUpdateTitle(book.title);
        setUpdateAuthor(book.author);
        setUpdateIsbn(book.isbn);
        setUpdateCategory(book.category);
        setUpdateQuantity(book.quantity);

        setShowUpdate(true);
        setShowBooks(false);
    };


    // ==============================
    // UPDATE BOOK
    // ==============================

    const updateBook = async () => {

        const updatedBook = {
            title: updateTitle,
            author: updateAuthor,
            isbn: updateIsbn,
            category: updateCategory,
            quantity: Number(updateQuantity)
        };

        try {

            const response = await api.put(
                `/books/${updateId}`,
                updatedBook
            );

            const updatedBookData = response.data;

            alert("Book updated Successfully");

            setBooks(prevBooks =>
                prevBooks.map(book =>
                    book.id === updateId
                        ? updatedBookData
                        : book
                )
            );

            setShowUpdate(false);
            setShowBooks(true);

        } catch (error) {

            console.error("Update book error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to update book"
            );
        }
    };


    // ==============================
    // DELETE BOOK
    // ==============================

    const deleteBook = async (id) => {

        try {

            await api.delete(`/books/${id}`);

            alert("Book deleted successfully");

            setBooks(prevBooks =>
                prevBooks.filter(book => book.id !== id)
            );

            await fetchBookCount();

        } catch (error) {

            console.error("Delete book error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to delete book"
            );
        }
    };


    // ==============================
    // FETCH BOOK COUNT
    // ==============================

    const fetchBookCount = async () => {

        try {

            const response = await api.get("/books/count");

            setBookCount(response.data);

        } catch (error) {

            console.error("Fetch book count error:", error);
        }
    };


    // ==============================
    // SEARCH BOOKS
    // ==============================

    const searchBooks = async () => {

        if (searchText.trim() === "") {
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
    // FETCH ALL BOOKS
    // ==============================

    const fetchBooks = async () => {

        try {

            const response = await api.get("/books");

            setBooks(response.data);

        } catch (error) {

            console.error("Fetch books error:", error);
        }
    };


    // ==============================
    // MEMBER STATES
    // ==============================

    const [showAddMember, setShowAddMember] = useState(false);
    const [showMembers, setShowMembers] = useState(false);


    // ==============================
    // ADD MEMBER
    // ==============================

    const addMember = async (registration) => {

        try {

            await api.post("/members", registration);

            alert("Member account created successfully");

            await fetchMembers();

            setShowAddMember(false);

        } catch (error) {

            console.error("Add member error:", error);

            throw error;
        }
    };


    // ==============================
    // UPDATE MEMBER STATES
    // ==============================

    const [showUpdateMember, setShowUpdateMember] = useState(false);

    const [updateMemebrId, setUpdateMemebrId] = useState(null);

    const [updateStudentName, setUpdateStudentName] = useState("");
    const [updateRollNo, setUpdateRollNo] = useState("");
    const [updateBranch, setUpdateBranch] = useState("");
    const [updatePhone, setUpdatePhone] = useState("");
    const [updateEmail, setUpdateEmail] = useState("");


    // ==============================
    // UPDATE MEMBER
    // ==============================

    const updateMember = async () => {

        const updatedMemberData = {
            studentName: updateStudentName,
            rollNo: updateRollNo,
            branch: updateBranch,
            phone: updatePhone,
            email: updateEmail
        };

        try {

            const response = await api.put(
                `/members/${updateMemebrId}`,
                updatedMemberData
            );

            const updatedMember = response.data;

            alert("Member updated Successfully");

            setMembers(prevMembers =>
                prevMembers.map(member =>
                    member.id === updateMemebrId
                        ? updatedMember
                        : member
                )
            );

            setShowUpdateMember(false);
            setShowMembers(true);

        } catch (error) {

            console.error("Update member error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to update member"
            );
        }
    };


    // ==============================
    // DELETE MEMBER
    // ==============================

    const deleteMember = async (id) => {

        try {

            await api.delete(`/members/${id}`);

            alert("Member deleted successfully");

            setMembers(prevMembers =>
                prevMembers.filter(member => member.id !== id)
            );

        } catch (error) {

            console.error("Delete member error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to delete member"
            );
        }
    };


    // ==============================
    // FETCH MEMBERS
    // ==============================

    const fetchMembers = async () => {

        try {

            const response = await api.get("/members");

            setMembers(response.data);

        } catch (error) {

            console.error("Fetch members error:", error);
        }
    };


    // ==============================
    // OPEN UPDATE MEMBER FORM
    // ==============================

    const openUpdateMemberForm = (member) => {

        setUpdateMemebrId(member.id);

        setUpdateStudentName(member.studentName);
        setUpdateRollNo(member.rollNo);
        setUpdateBranch(member.branch);
        setUpdatePhone(member.phone);
        setUpdateEmail(member.email);

        setShowUpdateMember(true);
        setShowMembers(false);
    };


    // ==============================
    // BORROW STATES
    // ==============================

    const [selectedBook, setSelectedBook] = useState(null);

    const [borrowRecords, setBorrowRecords] = useState([]);

    const [showBorrowForm, setShowBorrowForm] = useState(false);
    const [showBorrowRecords, setShowBorrowRecords] = useState(false);


    // ==============================
    // FETCH BORROW RECORDS
    // ==============================

    const fetchBorrowRecords = async () => {

        try {

            const response = await api.get("/borrow");

            setBorrowRecords(response.data);

        } catch (error) {

            console.error("Fetch borrow records error:", error);
        }
    };


    // ==============================
    // BORROW BOOK
    // ==============================

    const borrowBook = async (bookId, memberId, dueDate) => {

        try {

            await api.post(
                "/borrow",
                null,
                {
                    params: {
                        bookId,
                        memberId,
                        dueDate
                    }
                }
            );

            alert("Book borrowed successfully");

            setShowBorrowForm(false);
            setShowBorrowRecords(false);

            await fetchBorrowRecords();
            await fetchMembers();
            await fetchBookCount();
            await fetchBooks();
            return true;

        } catch (error) {

            console.error("Borrow book error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to Borrow book"
            );
            return false;
        }
    };


    // ==============================
    // OPEN BORROW FORM
    // ==============================

    const openBorrowForm = async (book) => {

        setSelectedBook(book);

        setShowBooks(false);

        await fetchMembers();

        setShowBorrowForm(true);
    };


    // ==============================
    // RETURN BOOK
    // ==============================

    const returnBook = async (id) => {

        try {

            await api.put(`/borrow/${id}/return`);

            alert("Book returned successfully");

            await fetchBorrowRecords();
            await fetchBooks();
            await fetchBookCount();

        } catch (error) {

            console.error("Return book error:", error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Failed to return book"
            );
        }
    };


    
// ==============================
// PAY FINE
// ==============================

const payFine = async (id) => {

    try {

        const response = await api.put(
            `/borrow/${id}/pay-fine`
        );

        alert("Fine payment successful!");

        // Update borrowing records
        setBorrowRecords(prevRecords =>
            prevRecords.map(record =>
                record.id === id
                    ? response.data
                    : record
            )
        );

    } catch (error) {

        console.error("Pay fine error:", error);

        alert(
            error.response?.data?.message ||
            error.response?.data ||
            "Failed to pay fine"
        );
    }
};



    // ==============================
    // EFFECTS
    // ==============================

    // Fetch borrow records

    useEffect(() => {

        if (showBorrowRecords) {
            fetchBorrowRecords();
        }

    }, [showBorrowRecords]);


    // Fetch members

    useEffect(() => {

        if (showMembers) {
            fetchMembers();
        }

    }, [showMembers]);


    // Initial book loading

    useEffect(() => {

        fetchBooks();
        fetchBookCount();

    }, []);


    // Search effect

    useEffect(() => {

        if (searchText.trim() === "") {
            fetchBooks();
            return;
        }

        searchBooks();

    }, [searchText, searchType]);


    // ==============================
    // UI
    // ==============================

    return (

        <div className="min-h-screen bg-[#E5ECE6] px-4 sm:px-8 lg:px-14 py-8 pb-14 text-[#293C32]">

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4">
                <img
                    src="https://assets.findmycollege.com/FMC_IMAGES/34133/logo.png"
                    alt="College logo"
                    className="h-14 w-14 rounded-xl border border-[#9DAFA2] bg-[#F8FAF7] p-1.5 object-contain shadow-sm"
                />
                <h1 className="text-[#18382B] text-2xl font-bold tracking-tight sm:text-4xl">
                    Library Management System
                </h1>
            </div>


            {/* NAVBAR */}

            <Navbar
                setShowBooks={setShowBooks}
                setShowAddBook={setShowAddBook}
                setShowUpdate={setShowUpdate}
                setShowAddMember={setShowAddMember}
                setShowMembers={setShowMembers}

                setShowBorrowForm={setShowBorrowForm}
                setShowBorrowRecords={setShowBorrowRecords}
            />


            {/* BOOK FORM */}

            {(showAddBook || showUpdate) && (

                <BookForm

                    showAddBook={showAddBook}

                    // Add Book

                    title={title}
                    setTitle={setTitle}

                    author={author}
                    setAuthor={setAuthor}

                    isbn={isbn}
                    setIsbn={setIsbn}

                    category={category}
                    setCategory={setCategory}

                    quantity={quantity}
                    setQuantity={setQuantity}


                    // Update Book

                    updateTitle={updateTitle}
                    setUpdateTitle={setUpdateTitle}

                    updateAuthor={updateAuthor}
                    setUpdateAuthor={setUpdateAuthor}

                    updateIsbn={updateIsbn}
                    setUpdateIsbn={setUpdateIsbn}

                    updateCategory={updateCategory}
                    setUpdateCategory={setUpdateCategory}

                    updateQuantity={updateQuantity}
                    setUpdateQuantity={setUpdateQuantity}


                    // Functions

                    addBook={addBook}
                    updateBook={updateBook}

                />
            )}


            {/* MEMBER FORM */}

            {showAddMember && (
                <div className="flex justify-center px-4 py-8">
                    <div className="w-full max-w-md bg-[#F1F4F0] border border-[#9DAFA2] rounded-2xl shadow-[0_16px_38px_rgba(24,56,43,0.14)] p-8">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-[#18382B]">
                                Create Member Account
                            </h2>
                            <p className="text-[#52655A] mt-2">
                                Register a member with the public registration form
                            </p>
                        </div>
                        <MemberRegistrationForm
                            onRegister={addMember}
                            submitLabel="Create Account"
                        />
                    </div>
                </div>
            )}

            {showUpdateMember && (
                <MemberForm

                    updateMember={updateMember}

                    updateStudentName={updateStudentName}
                    setUpdateStudentName={setUpdateStudentName}

                    updateRollNo={updateRollNo}
                    setUpdateRollNo={setUpdateRollNo}

                    updateBranch={updateBranch}
                    setUpdateBranch={setUpdateBranch}

                    updatePhone={updatePhone}
                    setUpdatePhone={setUpdatePhone}

                    updateEmail={updateEmail}
                    setUpdateEmail={setUpdateEmail}

                />
            )}


            {/* BORROW FORM */}

            {showBorrowForm && (

                <BorrowForm
                    books={books}
                    members={members}
                    borrowBook={borrowBook}
                    selectedBook={selectedBook}
                />
            )}


            {/* BORROW RECORDS */}

            {showBorrowRecords && (

                <BorrowList
                    borrowRecords={borrowRecords}
                    returnBook={returnBook}
                    payFine={payFine}
                />
            )}


            {/* MEMBER LIST */}

            {showMembers && (

                <MemberList
                    members={members}
                    openUpdateMemberForm={openUpdateMemberForm}
                    deleteMember={deleteMember}
                />
            )}


            {/* BOOK LIST */}

            {showBooks && (

                <BookList
                    books={books}
                    bookCount={bookCount}

                    openUpdateForm={openUpdateForm}
                    deleteBook={deleteBook}

                    searchText={searchText}
                    setSearchText={setSearchText}

                    searchType={searchType}
                    setSearchType={setSearchType}

                    fetchBooks={fetchBooks}
                    openBorrowForm={openBorrowForm}
                />
            )}

        </div>
    );
}

export default LibraryDashboard;
