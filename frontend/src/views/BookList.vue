<template>
  <div class="booklist-container">
    <div class="modern-container">
      <!-- Modern Header -->
      <div class="modern-header">
        <div class="modern-flex modern-justify-between modern-items-center">
          <div>
            <h1 class="modern-text-3xl modern-font-bold modern-text-gray-800 modern-mb-2">
              <i class="fas fa-book modern-mr-3"></i>Book Collection
            </h1>
            <p class="modern-text-gray-600">
              Discover amazing books in our collection
            </p>
          </div>
          <router-link 
            v-if="isAdmin" 
            to="/add-book" 
            class="modern-btn modern-btn-primary"
          >
            <i class="fas fa-plus modern-mr-2"></i>Add Book
          </router-link>
        </div>
      </div>

      <!-- Modern Search & Filters -->
      <div class="modern-card modern-mb-6">
        <div class="modern-card-body">
          <div class="search-filters">
            <div class="search-input-group">
              <i class="fas fa-search search-icon"></i>
              <input 
                v-model="searchQuery" 
                @input="searchBooks"
                type="text" 
                class="modern-input search-input" 
                placeholder="Search books by title or author..."
              >
            </div>
            
            <div class="filter-controls">
              <select v-model="selectedCategory" @change="filterBooks" class="modern-input modern-select">
                <option value="">All Categories</option>
                <option v-for="category in categories" :key="category" :value="category">
                  {{ category }}
                </option>
              </select>
              
              <select v-model="sortBy" @change="sortBooks" class="modern-input modern-select">
                <option value="">Sort By</option>
                <option value="title">Title A-Z</option>
                <option value="author">Author A-Z</option>
                <option value="price">Price Low-High</option>
                <option value="createdAt">Newest First</option>
              </select>
              
              <button @click="clearFilters" class="modern-btn modern-btn-secondary">
                <i class="fas fa-times modern-mr-2"></i>Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="modern-spinner-large"></div>
        <p class="modern-text-gray-600 modern-mt-4">Loading books...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="displayedBooks.length === 0" class="empty-state">
        <div class="empty-icon">
          <i class="fas fa-book-open"></i>
        </div>
        <h3 class="modern-text-xl modern-font-semibold modern-text-gray-700 modern-mb-2">
          No books found
        </h3>
        <p class="modern-text-gray-600">
          {{ searchQuery || selectedCategory ? 'Try adjusting your search filters' : 'No books available at the moment' }}
        </p>
        <button v-if="searchQuery || selectedCategory" @click="clearFilters" class="modern-btn modern-btn-primary modern-mt-4">
          Clear Filters
        </button>
      </div>

      <!-- Modern Book Grid -->
      <div v-else class="modern-book-grid">
        <div v-for="book in displayedBooks" :key="book._id" class="book-card">
          <div class="book-image-container">
            <img 
              :src="getBookImageUrl(book.image)" 
              :alt="book.title"
              class="book-image"
              @error="handleImageError"
            >
            <div class="book-actions">
              <button 
                @click="viewBookDetails(book._id)"
                class="action-btn view-btn"
                title="View Details"
              >
                <i class="fas fa-eye"></i>
              </button>
              <button 
                v-if="!isAdmin"
                @click="addToCart(book)"
                class="action-btn cart-btn"
                title="Add to Cart"
                :disabled="addingToCart[book._id]"
              >
                <i class="fas fa-shopping-cart"></i>
              </button>
              <button 
                v-if="isAdmin"
                @click="editBook(book._id)"
                class="action-btn edit-btn"
                title="Edit Book"
              >
                <i class="fas fa-edit"></i>
              </button>
            </div>
          </div>
          
            <div class="book-info">
            <div class="book-genre">
              <span class="modern-badge modern-badge-primary">{{ book.category }}</span>
            </div>            <h3 class="book-title">{{ book.title }}</h3>
            <p class="book-author">by {{ book.author }}</p>
            
            <div class="book-footer">
              <div class="book-price">${{ book.price.toFixed(2) }}</div>
              <div class="book-stock" :class="{ 'low-stock': book.stock < 5 }">
                {{ book.stock }} in stock
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Success Alert -->
      <div v-if="showAlert" class="modern-alert modern-alert-success alert-fixed">
        <i class="fas fa-check-circle modern-mr-2"></i>
        {{ alertMessage }}
      </div>
    </div>
  </div>
</template>

<script>
import bookService from '@/services/bookService'
import cartService from '@/services/cartService'

export default {
  name: 'BookList',
  data() {
    return {
      books: [],
      displayedBooks: [],
      categories: [],
      searchQuery: '',
      selectedCategory: '',
      sortBy: '',
      loading: true,
      addingToCart: {},
      showAlert: false,
      alertMessage: ''
    }
  },
  computed: {
    isAuthenticated() {
      return !!localStorage.getItem('token')
    },
    currentUser() {
      return JSON.parse(localStorage.getItem('user') || '{}')
    },
    isAdmin() {
      return this.currentUser && this.currentUser.role === 'admin'
    }
  },
  async mounted() {
    await this.loadBooks()
  },
  watch: {
    // Watch for route changes to reload books
    '$route'() {
      this.loadBooks()
    }
  },
  methods: {
    async loadBooks() {
      try {
        this.loading = true
        const response = await bookService.getAllBooks()
        this.books = response.data?.data || response.data || []
        this.displayedBooks = [...this.books]
        this.extractCategories()
      } catch (error) {
        alert('Error loading books')
        this.books = []
        this.displayedBooks = []
      } finally {
        this.loading = false
      }
    },

    extractCategories() {
      const categorySet = new Set(this.books.map(book => book.category))
      this.categories = Array.from(categorySet).sort()
    },

    searchBooks() {
      this.filterAndSort()
    },

    filterBooks() {
      this.filterAndSort()
    },

    sortBooks() {
      this.filterAndSort()
    },

    filterAndSort() {
      let filtered = [...this.books]

      // Search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(book => 
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query)
        )
      }

      // Category filter
      if (this.selectedCategory) {
        filtered = filtered.filter(book => book.category === this.selectedCategory)
      }

      // Sort
      if (this.sortBy) {
        filtered.sort((a, b) => {
          switch (this.sortBy) {
            case 'title':
              return a.title.localeCompare(b.title)
            case 'author':
              return a.author.localeCompare(b.author)
            case 'price':
              return a.price - b.price
            case 'createdAt':
              return new Date(b.createdAt) - new Date(a.createdAt)
            default:
              return 0
          }
        })
      }

      this.displayedBooks = filtered
    },

    clearFilters() {
      this.searchQuery = ''
      this.selectedCategory = ''
      this.sortBy = ''
      this.displayedBooks = [...this.books]
    },

    getBookImageUrl(imagePath) {
      if (!imagePath) return 'https://via.placeholder.com/300x400/e5e7eb/6b7280?text=No+Image'
      if (imagePath.startsWith('http')) return imagePath
      // Check if image is base64
      if (imagePath.startsWith('data:image')) {
        return imagePath
      }
      return `http://localhost:5000${imagePath}`
    },

    handleImageError(event) {
      event.target.src = 'https://via.placeholder.com/300x400/e5e7eb/6b7280?text=Book+Cover'
    },

    viewBookDetails(bookId) {
      this.$router.push(`/books/${bookId}`)
    },

    editBook(bookId) {
      this.$router.push(`/edit-book/${bookId}`)
    },

    async addToCart(book) {
      if (!this.isAuthenticated) {
        this.$router.push('/login')
        return
      }

      try {
        this.addingToCart[book._id] = true
        await cartService.addToCart(book._id, 1)
        this.showAlertMessage('Book added to cart successfully!')
      } catch (error) {
        alert('Error adding book to cart')
        this.showAlertMessage('Failed to add book to cart', 'error')
      } finally {
        this.addingToCart[book._id] = false
      }
    },

    showAlertMessage(message, type = 'success') {
      this.alertMessage = message
      this.showAlert = true
      setTimeout(() => {
        this.showAlert = false
      }, 3000)
    }
  }
}
</script>

<style scoped>
.booklist-container {
  min-height: 100vh;
  background: var(--gray-50);
  padding: var(--space-6) 0;
}

.modern-header {
  margin-bottom: var(--space-8);
}

.modern-mr-3 {
  margin-right: var(--space-3);
}

/* Search & Filters */
.search-filters {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-4);
  align-items: end;
}

.search-input-group {
  position: relative;
}

.search-icon {
  position: absolute;
  left: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--gray-400);
  z-index: 1;
}

.search-input {
  padding-left: 2.5rem;
}

.filter-controls {
  display: flex;
  gap: var(--space-3);
  align-items: center;
}

/* Loading & Empty States */
.loading-state,
.empty-state {
  text-align: center;
  padding: var(--space-12) var(--space-4);
}

.modern-spinner-large {
  width: 3rem;
  height: 3rem;
  border: 3px solid var(--gray-200);
  border-top: 3px solid var(--primary-500);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

.empty-icon {
  margin-bottom: var(--space-6);
}

.empty-icon i {
  font-size: 4rem;
  color: var(--gray-300);
}

/* Book Grid */
.modern-book-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-6);
}

.book-card {
  background: #ffffff;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--gray-200);
  transition: all 0.2s ease;
}

.book-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.book-image-container {
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
}

.book-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.book-card:hover .book-image {
  transform: scale(1.05);
}

.book-actions {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.book-card:hover .book-actions {
  opacity: 1;
}

.action-btn {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  backdrop-filter: blur(10px);
}

.view-btn {
  background: rgba(59, 130, 246, 0.9);
  color: white;
}

.cart-btn {
  background: rgba(16, 185, 129, 0.9);
  color: white;
}

.edit-btn {
  background: rgba(245, 158, 11, 0.9);
  color: white;
}

.action-btn:hover {
  transform: scale(1.1);
}

.book-info {
  padding: var(--space-4);
}

.book-genre {
  margin-bottom: var(--space-3);
}

.book-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--gray-800);
  margin-bottom: var(--space-2);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.book-author {
  color: var(--gray-600);
  margin-bottom: var(--space-4);
  font-size: 0.875rem;
}

.book-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.book-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-500);
}

.book-stock {
  font-size: 0.75rem;
  color: var(--gray-500);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.book-stock.low-stock {
  color: var(--warning-500);
}

/* Fixed Alert */
.alert-fixed {
  position: fixed;
  top: var(--space-4);
  right: var(--space-4);
  z-index: 1000;
  min-width: 300px;
  animation: slideInRight 0.3s ease;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .search-filters {
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }
  
  .filter-controls {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  }
  
  .modern-book-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: var(--space-4);
  }
  
  .modern-header .modern-flex {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-4);
  }
}
</style>
