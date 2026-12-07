function BookList({ 
  books, 
  bookCount, 
  openUpdateForm, 
  deleteBook, 
  searchText, 
  setSearchText, 
  searchType, 
  setSearchType, 
  fetchBooks,
  openBorrowForm
}) {

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">


      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#18382B]">
            All Books
          </h2>
          <p className="text-[#52655A] font-semibold mt-1">
            {bookCount} books in the library
          </p>
        </div>
      </div>



      <div className="bg-[#F1F4F0] border border-[#9DAFA2] rounded-xl p-4 mb-8 shadow-[0_8px_22px_rgba(24,56,43,0.09)]">
        <div className="flex flex-col md:flex-row gap-3">

          <div className="flex flex-col gap-2 flex-1 min-w-48">
            <label className="text-sm font-semibold text-[#293C32]" htmlFor="book-search">Search books</label>
            <input type="text"
              id="book-search"
              placeholder="Search by title or author"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="flex-1 min-h-11 border border-[#9DAFA2] rounded-lg px-4 py-2.5 bg-[#F8FAF7] text-[#293C32] outline-none focus:ring-4 focus:ring-[#234B3A]/20 focus:border-[#234B3A]"
            />
          </div>
          <div className="flex flex-col gap-2 min-w-40">
            <label className="text-sm font-semibold text-[#293C32]" htmlFor="book-search-type">Search by</label>
            <select
              id="book-search-type"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="min-h-11 border border-[#9DAFA2] rounded-lg px-3 py-2 bg-[#F8FAF7] text-[#293C32] focus:border-[#234B3A] focus:ring-4 focus:ring-[#234B3A]/20"
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
            </select>
          </div>

          <button
            onClick={() => {
              setSearchText("");
              fetchBooks();
            }}
            className="min-h-11 self-end px-4 py-2 rounded-lg border border-[#78A8BF] bg-[#DCEBF5] text-[#18394D] hover:bg-[#C4DFEC] transition shadow-sm"
          >
            Clear
          </button>
        </div>
      </div>




      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center items-stretch">

        {books.map(book => (

          <div
            key={book.id}
            className="w-full min-h-48 rounded-xl border border-[#9DAFA2] p-5 flex flex-col bg-[#F1F4F0] text-[#293C32] hover:bg-[#E7F0E8] hover:border-[#527D61] transition-all duration-300 shadow-[0_8px_22px_rgba(24,56,43,0.09)] hover:shadow-[0_14px_28px_rgba(24,56,43,0.16)]"
          >

            <p>Book Id: {book.id}</p>

            <h3 className="text-lg font-bold text-[#18382B]">
              Book Title: {book.title}
            </h3>

            <p className="text-[#293C32] font-semibold">
              Author: {book.author}
            </p>
            <p className="text-[#293C32] font-semibold">
              Isbn: {book.isbn}
            </p>
            <p className="text-[#293C32] font-semibold">
              Category: {book.category}
            </p>
            <p className="text-[#293C32] font-semibold">
              Quantity: {book.quantity}
            </p>
            <p className="text-[#293C32] font-semibold">
              Available: {book.available}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto pt-4">

              <button
                onClick={() => openUpdateForm(book)}
                className="px-4 py-2 rounded-lg border border-[#9B4A12] bg-[#BC5B16] text-white font-semibold hover:bg-[#98470F] transition shadow-sm"
              >
                Update
              </button>

              <button
                onClick={() => deleteBook(book.id)}
                className="px-4 py-2 rounded-lg border border-[#84221D] bg-[#A62F27] text-white font-semibold hover:bg-[#84221D] transition shadow-sm"
              >
                Delete
              </button>

              <button
                onClick={()=>{
                  openBorrowForm(book);
                  
                }}
                disabled={book.available<=0}
                className="px-4 py-2 rounded-lg bg-[#234B3A] text-white font-semibold hover:bg-[#173526] transition shadow-sm disabled:bg-[#74877A] disabled:cursor-not-allowed"
              >
                Borrow
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default BookList