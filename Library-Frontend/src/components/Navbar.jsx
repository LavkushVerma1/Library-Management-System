import { useState } from "react";


function Navbar({ 
  setShowBooks, 
  setShowAddBook, 
  setShowUpdate,
  setShowAddMember,
  setShowMembers,
  setShowBorrowForm,
  setShowBorrowRecords
}) {

  const [activeTab, setActiveTab] = useState("viewBooks");

  const closeAll = () => {
    setShowBooks(false);
    setShowAddBook(false);
    setShowUpdate(false);
    setShowAddMember(false);
    setShowMembers(false);
    setShowBorrowForm(false);
    setShowBorrowRecords(false);
  };

  const handleClick = (tab, setShow) => {
    closeAll();
    setShow(true);
    setActiveTab(tab);
  };

  const buttonClass = (tab) =>
    `min-h-11 px-4 py-2 border rounded-lg font-semibold text-sm transition-all duration-200 ${
      activeTab === tab
        ? "border-[#173526] bg-[#234B3A] text-white shadow-md"
        : "border-[#78A8BF] bg-[#DCEBF5] text-[#18394D] hover:bg-[#C4DFEC]"
    }`;

  return (
    <div className="mx-auto mt-6 mb-8 flex max-w-7xl flex-wrap justify-center gap-2.5 rounded-2xl border border-[#9DAFA2] bg-[#D5E2D8] p-3 shadow-[0_8px_22px_rgba(24,56,43,0.09)]">

      <button onClick={() => handleClick("addBook", setShowAddBook)}
        className={buttonClass("addBook")}>
        Add Book
      </button>

      <button onClick={() => handleClick("viewBooks", setShowBooks)}
        className={buttonClass("viewBooks")}>
        View All Books
      </button>

      <button onClick={() => handleClick("addMember", setShowAddMember)}
        className={buttonClass("addMember")}>
        Add Member
      </button>

      <button onClick={() => handleClick("viewMembers", setShowMembers)}
        className={buttonClass("viewMembers")}>
        View All Members
      </button>

      <button onClick={() => handleClick("borrowBook", setShowBorrowForm)}
        className={buttonClass("borrowBook")}>
        Borrow Book
      </button>

      <button onClick={() => handleClick("borrowRecords", setShowBorrowRecords)}
        className={buttonClass("borrowRecords")}>
        Borrow Records
      </button>

    </div>
  );
}

export default Navbar;