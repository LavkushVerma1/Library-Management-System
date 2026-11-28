import api from "../utils/api";

export const getAllBooks = async () => {
    const response = await api.get("/books");
    return response.data;
};

export const deleteBook = async (id) => {
    const response = await api.delete(`/books/${id}`);
    return response.data;
};
