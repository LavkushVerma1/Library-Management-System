import { useState } from "react";

function BorrowForm({ books, members, borrowBook, selectedBook
}) {

    const [bookId, setBookId] = useState(selectedBook ? selectedBook.id.toString() : "");
    const [memberId, setMemberId] = useState("")
    const [dueDate, setDueDate] = useState("")
    const [submitting, setSubmitting] = useState(false);
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    const minDueDate = today.toISOString().slice(0, 10);

    const handleBorrow = async () => {
        if (bookId === "" || memberId === "" || dueDate === "") {
            alert("Please fill all fields");
            return;
        }
        if (dueDate < minDueDate) {
            alert("Due date cannot be in the past");
            return;
        }

        setSubmitting(true);
        try {
            const borrowed = await borrowBook(bookId, memberId, dueDate);
            if (borrowed) {
                setBookId("");
                setMemberId("");
                setDueDate("");
            }
        } finally {
            setSubmitting(false);
        }
    }

    return (

        <div className="w-full max-w-xl mx-auto my-8 px-6 py-7 flex flex-col gap-4 border border-[#9DAFA2] rounded-2xl bg-[#F1F4F0] shadow-[0_16px_38px_rgba(24,56,43,0.14)]">

            <h2 className="text-2xl font-bold text-[#18382B]">
                Borrow Book
            </h2>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#293C32]" htmlFor="borrow-book">Book</label>
                <select
                    id="borrow-book"
                    value={bookId}
                    onChange={(e) => setBookId(e.target.value)}
                    className="w-full min-h-11 px-3.5 border border-[#9DAFA2] p-2 rounded-lg bg-[#F8FAF7] text-[#293C32] focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                >

                    <option value="">
                        Select Book
                    </option>
                    {books.map(book => (

                        <option
                            key={book.id}
                            value={book.id}
                            disabled={book.available <= 0}
                        >
                            {book.title}-Available: {book.available}

                        </option>

                    ))}

                </select>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#293C32]" htmlFor="borrow-member">Member</label>
                <select
                    id="borrow-member"
                    value={memberId}
                    onChange={(e) => setMemberId(e.target.value)}
                    className="w-full min-h-11 px-3.5 border border-[#9DAFA2] p-2 rounded-lg bg-[#F8FAF7] text-[#293C32] focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                >

                    <option value="">
                        Select Member
                    </option>
                    {members.map(member => (

                        <option
                            key={member.id}
                            value={member.id}
                        >
                            {member.studentName}- {member.rollNo}

                        </option>

                    ))}

                </select>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#293C32]" htmlFor="borrow-due-date">Due Date</label>
                <input
                    id="borrow-due-date"
                    type="date"
                    min={minDueDate}
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full min-h-11 px-3.5 border border-[#9DAFA2] p-2 rounded-lg bg-[#F8FAF7] text-[#293C32] focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
                />
            </div>

            <button
                onClick={handleBorrow}
                disabled={submitting}
                className="min-h-11 self-end px-5 py-2 rounded-lg bg-[#234B3A] hover:bg-[#173526] text-white font-semibold shadow-md transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {submitting ? "Borrowing..." : "Borrow Book"}
            </button>

        </div>

    )

}
export default BorrowForm