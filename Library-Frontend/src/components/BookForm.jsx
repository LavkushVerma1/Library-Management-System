function BookForm({

  showAddBook,

  title,
  setTitle,

  author,
  setAuthor,

  isbn,
  setIsbn,

  category,
  setCategory,

  quantity,
  setQuantity,



  updateTitle,
  setUpdateTitle,

  updateAuthor,
  setUpdateAuthor,

  updateIsbn,
  setUpdateIsbn,

  updateCategory,
  setUpdateCategory,

  updateQuantity,
  setUpdateQuantity,

  addBook,
  updateBook

}) {

  return (
    <div className="w-full max-w-xl mx-auto my-8 px-6 py-7 flex flex-col gap-4 border border-[#9DAFA2] rounded-2xl bg-[#F1F4F0] shadow-[0_16px_38px_rgba(24,56,43,0.14)]">

      <h2 className="text-2xl font-bold text-[#18382B] mb-1">
        {showAddBook ? "Add Book" : "Update Book"}
      </h2>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-[#293C32]" htmlFor="book-title">Book Title</label>
        <input
          id="book-title"
          type="text"
          placeholder="Enter book title"
          value={showAddBook ? title : updateTitle}
          onChange={(e) =>
            showAddBook
              ? setTitle(e.target.value)
              : setUpdateTitle(e.target.value)
          }
          className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-[#293C32]" htmlFor="book-author">Author</label>
        <input
          id="book-author"
          type="text"
          placeholder="Enter author"
          value={showAddBook ? author : updateAuthor}
          onChange={(e) =>
            showAddBook
              ? setAuthor(e.target.value)
              : setUpdateAuthor(e.target.value)
          }
          className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-[#293C32]" htmlFor="book-isbn">ISBN</label>
        <input
          id="book-isbn"
          type="number"
          placeholder="Enter ISBN"
          value={showAddBook ? isbn : updateIsbn}
          onChange={(e) =>
            showAddBook
              ? setIsbn(e.target.value)
              : setUpdateIsbn(e.target.value)
          }
          className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-[#293C32]" htmlFor="book-category">Category</label>
        <input
          id="book-category"
          type="text"
          placeholder="Enter category"
          value={showAddBook ? category : updateCategory}
          onChange={(e) =>
            showAddBook
              ? setCategory(e.target.value)
              : setUpdateCategory(e.target.value)
          }
          className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-[#293C32]" htmlFor="book-quantity">Quantity</label>
        <input
          id="book-quantity"
          type="number"
          min="1"
          step="1"
          required
          placeholder="Enter quantity"
          value={showAddBook ? quantity : updateQuantity}
          onChange={(e) =>
            showAddBook
              ? setQuantity(e.target.value)
              : setUpdateQuantity(e.target.value)
          }
          className="w-full min-h-11 px-3.5 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
        />
      </div>

      <button
        onClick={showAddBook ? addBook : updateBook}
        className={`min-h-11 self-end px-5 py-2.5 rounded-lg text-white font-semibold transition shadow-md hover:-translate-y-0.5 ${
          showAddBook
            ? "bg-[#234B3A] hover:bg-[#173526]"
            : "bg-[#BC5B16] hover:bg-[#98470F]"
        }`}
      >
        {showAddBook ? "Submit" : "Submit Update"}
      </button>

    </div>
  )
}

export default BookForm