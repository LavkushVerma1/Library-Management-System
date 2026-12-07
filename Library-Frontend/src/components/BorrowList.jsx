import React from "react";

const BorrowList = ({
    borrowRecords = [],
    returnBook,
    payFine
}) => {

    const totalPendingFine = borrowRecords.reduce(
        (total, record) => {
            if (record.finePaymentStatus === "PENDING") {
                return total + Number(record.fineAmount || 0);
            }
            return total;
        },
        0
    );

    return (
        <div className="max-w-7xl mx-auto bg-[#F1F4F0] border border-[#9DAFA2] rounded-2xl shadow-[0_16px_38px_rgba(24,56,43,0.14)] p-6 mt-8 text-[#293C32]">

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                <h2 className="text-2xl font-bold text-[#18382B]">
                    Borrow Records
                </h2>

                <div className="border border-[#D5904F] bg-[#FBE7D3] text-[#71380E] px-5 py-3 rounded-xl shadow-sm">
                    <p className="text-sm font-medium">
                        Total Pending Fine
                    </p>

                    <p className="text-2xl font-bold">
                        ₹{totalPendingFine.toFixed(2)}
                    </p>
                </div>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full min-w-880px text-left border-collapse">

                    <thead>
                        <tr className="bg-[#D4E1D8] text-[#263B30]">

                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Book</th>
                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Member</th>
                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Borrow Date</th>
                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Due Date</th>
                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Return Date</th>
                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Status</th>
                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Fine</th>
                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Payment</th>
                            <th className="border-b border-[#9DAFA2] px-4 py-3 text-xs font-bold uppercase tracking-wide">Action</th>

                        </tr>
                    </thead>

                    <tbody>

                        {borrowRecords.length === 0 ? (

                            <tr>
                                <td
                                    colSpan="9"
                                    className="text-center p-6 text-[#52655A]"
                                >
                                    No borrow records found
                                </td>
                            </tr>

                        ) : (

                            borrowRecords.map((record) => {

                                const isReturned = Boolean(record.returnDate);

                                const fine = Number(record.fineAmount || 0);

                                return (

                                    <tr
                                        key={record.id}
                                        className="border-b border-[#B8C7BA] hover:bg-[#E5F0E7] text-[#293C32] transition-colors"
                                    >

                                        <td className="px-4 py-3.5 font-semibold">
                                            {record.book?.title || "N/A"}
                                        </td>

                                        <td className="px-4 py-3.5">
                                            {record.member?.studentName || "N/A"}
                                        </td>

                                        <td className="px-4 py-3.5">
                                            {record.borrowDate || "N/A"}
                                        </td>

                                        <td className="px-4 py-3.5">
                                            {record.dueDate || "N/A"}
                                        </td>

                                        <td className="px-4 py-3.5">
                                            {record.returnDate || "Not returned"}
                                        </td>

                                        <td className="px-4 py-3.5">

                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                    isReturned
                                                        ? "bg-[#DCE9DE] text-[#173526]"
                                                        : "bg-[#DCEBF5] text-[#18394D]"
                                                }`}
                                            >
                                                {isReturned ? "Returned" : "Borrowed"}
                                            </span>

                                        </td>

                                        <td className="px-4 py-3.5 font-semibold">
                                            ₹{fine.toFixed(2)}
                                        </td>

                                        <td className="px-4 py-3.5">

                                            {record.finePaymentStatus === "PAID" ? (

                                                <span className="inline-flex px-3 py-1 rounded-full bg-[#DCE9DE] text-[#173526] font-bold">
                                                    PAID
                                                </span>

                                            ) : record.finePaymentStatus === "PENDING" ? (

                                                <span className="inline-flex px-3 py-1 rounded-full bg-[#FBE7D3] text-[#71380E] font-bold">
                                                    PENDING
                                                </span>

                                            ) : (

                                                <span className="text-[#52655A]">
                                                    N/A
                                                </span>

                                            )}

                                        </td>

                                        <td className="px-4 py-3.5">

                                            {!isReturned ? (

                                                <button
                                                    onClick={() => returnBook(record.id)}
                                                    className="bg-[#234B3A] hover:bg-[#173526] text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition hover:-translate-y-0.5"
                                                >
                                                    Return Book
                                                </button>

                                            ) : record.finePaymentStatus === "PENDING" ? (

                                                <button
                                                    onClick={() => payFine(record.id)}
                                                    className="bg-[#BC5B16] hover:bg-[#98470F] text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition hover:-translate-y-0.5"
                                                >
                                                    Pay Fine
                                                </button>

                                            ) : record.finePaymentStatus === "PAID" ? (

                                                <span className="text-[#173526] font-bold">
                                                    Paid
                                                </span>

                                            ) : (

                                                <span className="text-[#52655A]">
                                                    Completed
                                                </span>

                                            )}

                                        </td>

                                    </tr>

                                );
                            })

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default BorrowList;