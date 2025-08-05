<template>
  <div class="admin-book-list">
    <!-- Header -->
    <div class="page-header">
      <div class="container-fluid">
        <div class="row align-items-center">
          <div class="col">
            <h1 class="page-title">
              <i class="fas fa-book me-3"></i>
              Book Management
            </h1>
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <router-link to="/admin">Dashboard</router-link>
                </li>
                <li class="breadcrumb-item active">Book Management</li>
              </ol>
            </nav>
          </div>
          <div class="col-auto">
            <router-link to="/add-book" class="btn btn-primary">
              <i class="fas fa-plus me-2"></i>
              Add New Book
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="container-fluid">
      <div class="card">
        <div class="card-header">
          <div class="row align-items-center">
            <div class="col">
              <h3 class="card-title mb-0">Book List</h3>
            </div>
            <div class="col-auto">
              <div class="input-group">
                <input 
                  v-model="searchTerm" 
                  type="text" 
                  class="form-control" 
                  placeholder="Search books..."
                >
                <button class="btn btn-outline-secondary" type="button">
                  <i class="fas fa-search"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="card-body p-0">
          <!-- Loading State -->
          <div v-if="loading" class="text-center py-5">
            <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-2">Loading book list...</p>
          </div>

          <!-- Books Grid -->
          <div v-else class="books-grid p-4">
            <div class="row g-4">
              <div v-for="(book, index) in filteredBooks" :key="book._id || book.id" class="col-xl-3 col-lg-4 col-md-6 d-flex">
                <div class="book-card w-100">
                  <div class="book-card-header">
                    <div class="book-number">#{{ index + 1 }}</div>
                    <div class="book-status">
                      <span 
                        class="status-badge" 
                        :class="book.stockQuantity > 0 ? 'status-available' : 'status-out'"
                      >
                        {{ book.stockQuantity > 0 ? 'In Stock' : 'Out of Stock' }}
                      </span>
                    </div>
                  </div>
                  
                  <div class="book-image-container">
                    <img 
                      :src="book.image || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=280&fit=crop'" 
                      :alt="book.title"
                      class="book-cover"
                      @error="handleImageError"
                    >
                    <div class="book-overlay">
                      <button 
                        @click="viewBook(book)" 
                        class="view-btn"
                        title="View Details"
                      >
                        <i class="fas fa-eye"></i>
                        <span>View Details</span>
                      </button>
                    </div>
                  </div>
                  
                  <div class="book-info">
                    <div class="book-content">
                      <div class="book-title">{{ book.title }}</div>
                      <div class="book-author">{{ book.author }}</div>
                      
                      <div class="book-meta">
                        <div class="book-genre">
                          <i class="fas fa-tag"></i>
                          {{ book.category }}
                        </div>
                        <div class="book-isbn">
                          <i class="fas fa-barcode"></i>
                          {{ book.isbn || 'N/A' }}
                        </div>
                      </div>
                    </div>
                    
                    <div class="book-footer">
                      <div class="book-stats">
                        <div class="stat-item">
                          <div class="stat-label">Selling Price</div>
                          <div class="stat-value price">{{ formatPrice(book.price) }}</div>
                        </div>
                        <div class="stat-item">
                          <div class="stat-label">Quantity</div>
                          <div class="stat-value stock" :class="getStockClass(book.stockQuantity)">
                            {{ book.stockQuantity }}
                          </div>
                        </div>
                      </div>
                      
                      <div class="book-date">
                        <i class="fas fa-calendar-alt"></i>
                        {{ formatDate(book.createdAt) }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Empty State -->
            <div v-if="!loading && filteredBooks.length === 0" class="empty-state">
              <div class="empty-icon">
                <i class="fas fa-book-open"></i>
              </div>
              <h5>No books found</h5>
              <p>Try changing search keywords or add new books</p>
              <router-link to="/add-book" class="btn btn-primary">
                <i class="fas fa-plus me-2"></i>
                Add New Book
              </router-link>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div v-if="!loading && filteredBooks.length > 0" class="card-footer">
          <div class="row align-items-center">
            <div class="col">
              <small class="text-muted">
                Showing {{ filteredBooks.length }} of {{ books.length }} books
              </small>
            </div>
            <div class="col-auto">
              <!-- Pagination controls would go here -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import bookService from '../services/bookService'

export default {
  name: 'AdminBookList',
  data() {
    return {
      books: [],
      loading: false,
      searchTerm: ''
    }
  },
  computed: {
    filteredBooks() {
      if (!this.searchTerm) return this.books
      
      const term = this.searchTerm.toLowerCase()
      return this.books.filter(book => 
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.category.toLowerCase().includes(term)
      )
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
        this.books = response.data.data || []
      } catch (error) {
        console.error('Error loading books:', error)
        this.showAlert('Unable to load book list!', 'danger')
      } finally {
        this.loading = false
      }
    },

    viewBook(book) {
      this.$router.push(`/books/${book._id || book.id}`)
    },

    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'USD'
      }).format(price)
    },

    formatDate(date) {
      if (!date) return 'N/A'
      return new Date(date).toLocaleDateString('vi-VN')
    },

    getStockClass(stock) {
      if (stock > 10) return 'stock-high'
      if (stock > 0) return 'stock-medium'
      return 'stock-low'
    },

    handleImageError(event) {
      // Fallback to a default book image if the current image fails to load
      event.target.src = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=280&fit=crop'
    },

    showAlert(message, type) {
      const alertDiv = document.createElement('div')
      alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`
      alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;'
      alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      `
      document.body.appendChild(alertDiv)
      
      setTimeout(() => {
        if (alertDiv.parentNode) {
          alertDiv.parentNode.removeChild(alertDiv)
        }
      }, 3000)
    }
  }
}
</script>

<style scoped>
.admin-book-list {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

.page-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 2rem 0;
  margin-bottom: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.page-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.breadcrumb {
  margin: 0.5rem 0 0 0;
  background: none;
  padding: 0;
}

.breadcrumb a {
  color: #667eea;
  text-decoration: none;
  transition: color 0.3s ease;
}

.breadcrumb a:hover {
  color: #5a67d8;
}

.card {
  border: none;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
}

.card-header {
  background: transparent;
  border-bottom: 1px solid rgba(226, 232, 240, 0.5);
  padding: 2rem;
  border-radius: 20px 20px 0 0;
}

.card-title {
  color: #2d3748;
  font-weight: 700;
  font-size: 1.4rem;
}

/* Books Grid */
.books-grid {
  min-height: 400px;
}

.book-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.8);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.book-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.book-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem 0.5rem;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
}

.book-number {
  background: rgba(255, 255, 255, 0.9);
  color: #4a5568;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.status-available {
  background: rgba(72, 187, 120, 0.9);
  color: white;
}

.status-out {
  background: rgba(245, 101, 101, 0.9);
  color: white;
}

.book-image-container {
  position: relative;
  height: 280px;
  overflow: hidden;
  background: linear-gradient(135deg, #f7fafc, #edf2f7);
  flex-shrink: 0;
}

.book-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.book-card:hover .book-cover {
  transform: scale(1.05);
}

.book-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.book-card:hover .book-overlay {
  opacity: 1;
}

.view-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transform: translateY(10px);
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.book-card:hover .view-btn {
  transform: translateY(0);
}

.view-btn:hover {
  background: #5a67d8;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}

.book-info {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.book-content {
  flex: 1;
}

.book-footer {
  margin-top: auto;
}

.book-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.5rem;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.6em;
}

.book-author {
  color: #718096;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  font-weight: 500;
  min-height: 1.3em;
}

.book-meta {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.book-genre, .book-isbn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: #4a5568;
}

.book-genre i, .book-isbn i {
  color: #667eea;
  width: 12px;
}

.book-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 1rem;
  background: #f7fafc;
  border-radius: 12px;
}

.stat-item {
  text-align: center;
}

.stat-label {
  font-size: 0.75rem;
  color: #718096;
  margin-bottom: 0.25rem;
  text-transform: uppercase;
  font-weight: 600;
}

.stat-value {
  font-size: 1rem;
  font-weight: 700;
}

.stat-value.price {
  color: #667eea;
}

.stat-value.stock-high {
  color: #48bb78;
}

.stat-value.stock-medium {
  color: #ed8936;
}

.stat-value.stock-low {
  color: #e53e3e;
}

.book-date {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: #718096;
  padding-top: 0.75rem;
  border-top: 1px solid #e2e8f0;
}

.book-date i {
  color: #667eea;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #718096;
}

.empty-icon {
  font-size: 4rem;
  color: #cbd5e0;
  margin-bottom: 1.5rem;
}

.empty-state h5 {
  color: #4a5568;
  margin-bottom: 0.5rem;
}

.empty-state p {
  margin-bottom: 1.5rem;
}

/* Responsive */
@media (max-width: 1200px) {
  .book-card-header {
    padding: 0.75rem 1rem 0.5rem;
  }
  
  .book-info {
    padding: 1.25rem;
  }
}

@media (max-width: 992px) {
  .books-grid .row {
    --bs-gutter-x: 1rem;
    --bs-gutter-y: 1rem;
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: 1.5rem 0;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .card-header {
    padding: 1.5rem;
  }
  
  .books-grid {
    padding: 2rem 1rem;
  }
  
  .book-image-container {
    height: 240px;
  }
  
  .book-stats {
    gap: 0.75rem;
    padding: 0.75rem;
  }
  
  .empty-state {
    padding: 3rem 1rem;
  }
  
  .empty-icon {
    font-size: 3rem;
  }
}

@media (max-width: 576px) {
  .book-card-header {
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;
  }
  
  .book-image-container {
    height: 200px;
  }
  
  .book-info {
    padding: 1rem;
  }
  
  .book-stats {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
}
</style>
