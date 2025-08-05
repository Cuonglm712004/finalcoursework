<template>
  <div class="container py-4">
    <!-- Loading -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary"></div>
      <p class="mt-2">Loading...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="alert alert-danger">
      <i class="fas fa-exclamation-triangle"></i> {{ error }}
      <div class="mt-3">
        <router-link to="/books" class="btn btn-primary">
          <i class="fas fa-arrow-left"></i> Back to list
        </router-link>
      </div>
    </div>

    <!-- Book Details -->
    <div v-else-if="book" class="row">
      <div class="col-lg-4 mb-4">
        <div class="card">
          <img 
            :src="bookImage" 
            :alt="book.title"
            class="card-img-top book-image"
            @error="handleImageError"
          >
        </div>
      </div>
      
      <div class="col-lg-8">
        <div class="card shadow">
          <div class="card-header bg-primary text-white">
            <div class="d-flex justify-content-between align-items-center">
              <h1 class="h3 mb-0">{{ book.title }}</h1>
              <div v-if="isAdmin" class="btn-group">
                <router-link :to="`/edit-book/${book._id}`" class="btn btn-light btn-sm">
                  <i class="fas fa-edit"></i> Edit
                </router-link>
                <button @click="confirmDelete" class="btn btn-danger btn-sm">
                  <i class="fas fa-trash"></i> Delete
                </button>
              </div>
            </div>
          </div>
          
          <div class="card-body">
            <div class="row mb-3">
              <div class="col-sm-3"><strong>Author:</strong></div>
              <div class="col-sm-9">{{ book.author }}</div>
            </div>
            <div class="row mb-3">
              <div class="col-sm-3"><strong>ISBN:</strong></div>
              <div class="col-sm-9">{{ book.isbn }}</div>
            </div>
            <div class="row mb-3">
              <div class="col-sm-3"><strong>Category:</strong></div>
              <div class="col-sm-9">
                <span class="badge bg-secondary">{{ book.category }}</span>
              </div>
            </div>
            <div class="row mb-3">
              <div class="col-sm-3"><strong>Price:</strong></div>
              <div class="col-sm-9">
                <span class="h4 text-success">${{ book.price }}</span>
              </div>
            </div>
            <div class="row mb-3" v-if="book.publishedDate">
              <div class="col-sm-3"><strong>Published:</strong></div>
              <div class="col-sm-9">{{ formatDate(book.publishedDate) }}</div>
            </div>
            <div class="row mb-3" v-if="book.pages">
              <div class="col-sm-3"><strong>Pages:</strong></div>
              <div class="col-sm-9">{{ book.pages }}</div>
            </div>
            <div class="row mb-3" v-if="book.publisher">
              <div class="col-sm-3"><strong>Publisher:</strong></div>
              <div class="col-sm-9">{{ book.publisher }}</div>
            </div>
            <div class="row mb-3">
              <div class="col-sm-3"><strong>Stock:</strong></div>
              <div class="col-sm-9">
                <span :class="stockStatusClass">
                  <i :class="stockIcon"></i> {{ stockStatus }}
                </span>
              </div>
            </div>
            
            <div v-if="book.description" class="mb-4">
              <h5>Description</h5>
              <p class="text-muted">{{ book.description }}</p>
            </div>

            <div class="d-flex gap-2 flex-wrap">
              <button 
                v-if="!isAdmin && book.inStock && book.stockQuantity > 0"
                @click="addToCart" 
                :disabled="addingToCart"
                class="btn btn-success"
              >
                <i v-if="addingToCart" class="fas fa-spinner fa-spin"></i>
                <i v-else class="fas fa-shopping-cart"></i>
                {{ addingToCart ? 'Adding...' : 'Add to Cart' }}
              </button>
              
              <router-link to="/books" class="btn btn-secondary">
                <i class="fas fa-arrow-left"></i> Back to list
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete Modal -->
    <div class="modal fade" id="deleteModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title text-danger">
              <i class="fas fa-exclamation-triangle"></i> Confirm Delete
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            Are you sure you want to delete "{{ book?.title }}"? This action cannot be undone.
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" @click="deleteBook" class="btn btn-danger">
              <i v-if="deleting" class="fas fa-spinner fa-spin"></i>
              {{ deleting ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import bookService from '@/services/bookService'
import cartService from '@/services/cartService'

export default {
  name: 'BookDetail',
  data() {
    return {
      book: null,
      loading: true,
      error: null,
      addingToCart: false,
      deleting: false,
      defaultImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop'
    }
  },
  computed: {
    isAdmin() {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      return user.role === 'admin'
    },
    bookImage() {
      if (!this.book?.image) return this.defaultImage
      // Check if image is HTTP URL
      if (this.book.image.startsWith('http')) {
        return this.book.image
      }
      // Check if image is base64
      if (this.book.image.startsWith('data:image')) {
        return this.book.image
      }
      // Local file path
      return `http://localhost:5000${this.book.image}`
    },
    stockStatus() {
      if (!this.book?.inStock) return 'Out of Stock'
      if (this.book.stockQuantity === 0) return 'Out of Stock'
      if (this.book.stockQuantity <= 5) return 'Low Stock'
      return 'In Stock'
    },
    stockStatusClass() {
      if (!this.book?.inStock || this.book.stockQuantity === 0) return 'text-danger'
      if (this.book.stockQuantity <= 5) return 'text-warning'
      return 'text-success'
    },
    stockIcon() {
      if (!this.book?.inStock || this.book.stockQuantity === 0) return 'fas fa-times-circle'
      if (this.book.stockQuantity <= 5) return 'fas fa-exclamation-triangle'
      return 'fas fa-check-circle'
    }
  },
  async mounted() {
    await this.fetchBook()
  },
  watch: {
    // Watch for route changes to reload book data
    '$route'() {
      this.fetchBook()
    }
  },
  methods: {
    async fetchBook() {
      try {
        this.loading = true
        const response = await bookService.getBookById(this.$route.params.id)
        this.book = response.data.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load book details'
      } finally {
        this.loading = false
      }
    },
    async addToCart() {
      try {
        this.addingToCart = true
        await cartService.addToCart(this.book._id, 1)
        this.$toast?.success?.('Book added to cart successfully!')
      } catch (error) {
        this.$toast?.error?.(error.response?.data?.message || 'Failed to add book to cart')
      } finally {
        this.addingToCart = false
      }
    },
    confirmDelete() {
      const modal = new bootstrap.Modal(document.getElementById('deleteModal'))
      modal.show()
    },
    async deleteBook() {
      try {
        this.deleting = true
        await bookService.deleteBook(this.book._id)
        // Đóng modal thủ công trước khi chuyển route
        const modalEl = document.getElementById('deleteModal')
        if (modalEl) {
          const modalInstance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl)
          modalInstance.hide()
        }
        this.$toast?.success?.('Book deleted successfully!')
        // Đợi modal đóng xong mới chuyển route
        setTimeout(() => {
          this.$router.push('/books')
        }, 300)
      } catch (error) {
        this.$toast?.error?.(error.response?.data?.message || 'Failed to delete book')
      } finally {
        this.deleting = false
      }
    },
    handleImageError(event) {
      event.target.src = this.defaultImage
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString()
    }
  }
}
</script>

<style scoped>
.book-image {
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
}

.card {
  border: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.card-header {
  border-bottom: none;
}

.badge {
  font-size: 0.9em;
}

.btn {
  border-radius: 6px;
}

.gap-2 {
  gap: 0.5rem !important;
}
</style>
