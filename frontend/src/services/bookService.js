import API from './api'

const bookService = {
  getAllBooks: (params = {}) => API.get('/books', { params }),
  getBookById: (id) => API.get(`/books/${id}`),
  createBook: (bookData) => API.post('/books', bookData),
  updateBook: (id, bookData) => API.put(`/books/${id}`, bookData),
  deleteBook: (id) => API.delete(`/books/${id}`),
  searchBooks: (query) => API.get('/books', { params: { search: query } }),
  uploadBookImage: (id, formData) => API.post(`/books/${id}/upload-image`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export default bookService
