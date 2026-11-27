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
        <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                <h2 className="text-2xl font-bold text-gray-800">
                    Borrow Records
                </h2>

                <div className="bg-red-100 text-red-700 px-5 py-3 rounded-xl">
                    <p className="text-sm font-medium">
                        Total Pending Fine
                    </p>

                    <p className="text-2xl font-bold">
                        ₹{totalPendingFine.toFixed(2)}
                    </p>
                </div>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full text-left border-collapse">

                    <thead>
                        <tr className="bg-gray-100 text-gray-700">

                            <th className="p-3">Book</th>
                            <th className="p-3">Member</th>
                            <th className="p-3">Borrow Date</th>
                            <th className="p-3">Due Date</th>
                            <th className="p-3">Return Date</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Fine</th>
                            <th className="p-3">Payment</th>
                            <th className="p-3">Action</th>

                        </tr>
                    </thead>

                    <tbody>

                        {borrowRecords.length === 0 ? (

                            <tr>
                                <td
                                    colSpan="9"
                                    className="text-center p-6 text-gray-500"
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
                                        className="border-b hover:bg-gray-50"
                                    >

                                        <td className="p-3 font-medium">
                                            {record.book?.title || "N/A"}
                                        </td>

                                        <td className="p-3">
                                            {record.member?.studentName || "N/A"}
                                        </td>

                                        <td className="p-3">
                                            {record.borrowDate || "N/A"}
                                        </td>

                                        <td className="p-3">
                                            {record.dueDate || "N/A"}
                                        </td>

                                        <td className="p-3">
                                            {record.returnDate || "Not returned"}
                                        </td>

                                        <td className="p-3">

                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                    isReturned
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                                }`}
                                            >
                                                {isReturned ? "Returned" : "Borrowed"}
                                            </span>

                                        </td>

                                        <td className="p-3 font-semibold">
                                            ₹{fine.toFixed(2)}
                                        </td>

                                        <td className="p-3">

                                            {record.finePaymentStatus === "PAID" ? (

                                                <span className="text-green-600 font-semibold">
                                                    PAID
                                                </span>

                                            ) : record.finePaymentStatus === "PENDING" ? (

                                                <span className="text-red-600 font-semibold">
                                                    PENDING
                                                </span>

                                            ) : (

                                                <span className="text-gray-500">
                                                    N/A
                                                </span>

                                            )}

                                        </td>

                                        <td className="p-3">

                                            {!isReturned ? (

                                                <button
                                                    onClick={() => returnBook(record.id)}
                                                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
                                                >
                                                    Return Book
                                                </button>

                                            ) : record.finePaymentStatus === "PENDING" ? (

                                                <button
                                                    onClick={() => payFine(record.id)}
                                                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
                                                >
                                                    Pay Fine
                                                </button>

                                            ) : record.finePaymentStatus === "PAID" ? (

                                                <span className="text-green-600 font-semibold">
                                                    Paid
                                                </span>

                                            ) : (

                                                <span className="text-gray-400">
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