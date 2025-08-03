<template>
  <div class="edit-book-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="container-fluid">
        <div class="row align-items-center">
          <div class="col">
            <h1 class="page-title">
              <i class="fas fa-edit me-3"></i>
              Edit Book
            </h1>
          </div>
          <div class="col-auto">
            <router-link to="/admin/books" class="btn btn-outline-light">
              <i class="fas fa-arrow-left me-2"></i>
              Back to Books
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="container-fluid">
      <div class="row justify-content-center">
        <div class="col-xl-8 col-lg-10">
          <!-- Loading State -->
          <div v-if="loading" class="text-center py-5">
            <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;"></div>
            <p class="mt-3 h5">Loading book...</p>
          </div>

          <!-- Error State -->
          <div v-else-if="loadError" class="alert alert-danger">
            <i class="fas fa-exclamation-triangle me-2"></i>
            {{ loadError }}
          </div>

          <!-- Edit Form -->
          <form v-else @submit.prevent="submitForm" class="form-card">
            <!-- Basic Info -->
            <div class="form-section">
              <h3 class="section-title">
                <i class="fas fa-info-circle"></i>
                Basic Information
              </h3>
              
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Title *</label>
                  <input
                    v-model="form.title"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.title }"
                    required
                  >
                  <div v-if="errors.title" class="invalid-feedback">{{ errors.title }}</div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Author *</label>
                  <input
                    v-model="form.author"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.author }"
                    required
                  >
                  <div v-if="errors.author" class="invalid-feedback">{{ errors.author }}</div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">ISBN *</label>
                  <input
                    v-model="form.isbn"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.isbn }"
                    required
                  >
                  <div v-if="errors.isbn" class="invalid-feedback">{{ errors.isbn }}</div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Genre *</label>
                  <select
                    v-model="form.genre"
                    class="form-select"
                    :class="{ 'is-invalid': errors.genre }"
                    required
                  >
                    <option value="">Select genre</option>
                    <option v-for="genre in genres" :key="genre" :value="genre">{{ genre }}</option>
                  </select>
                  <div v-if="errors.genre" class="invalid-feedback">{{ errors.genre }}</div>
                </div>
              </div>
            </div>

            <!-- Pricing & Details -->
            <div class="form-section">
              <h3 class="section-title">
                <i class="fas fa-dollar-sign"></i>
                Pricing & Details
              </h3>
              
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Price *</label>
                  <div class="input-group">
                    <span class="input-group-text">$</span>
                    <input
                      v-model.number="form.price"
                      type="number"
                      class="form-control"
                      :class="{ 'is-invalid': errors.price }"
                      min="0"
                      step="0.01"
                      required
                    >
                  </div>
                  <div v-if="errors.price" class="invalid-feedback">{{ errors.price }}</div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Published Date *</label>
                  <input
                    v-model="form.publishedDate"
                    type="date"
                    class="form-control"
                    :class="{ 'is-invalid': errors.publishedDate }"
                    :max="today"
                    required
                  >
                  <div v-if="errors.publishedDate" class="invalid-feedback">{{ errors.publishedDate }}</div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Publisher</label>
                  <input v-model="form.publisher" type="text" class="form-control">
                </div>

                <div class="col-md-6">
                  <label class="form-label">Language</label>
                  <select v-model="form.language" class="form-select">
                    <option value="English">English</option>
                    <option value="Vietnamese">Vietnamese</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Pages</label>
                  <input v-model.number="form.pages" type="number" class="form-control" min="1">
                </div>

                <div class="col-md-6">
                  <label class="form-label">Stock Quantity</label>
                  <input v-model.number="form.stockQuantity" type="number" class="form-control" min="0">
                </div>

                <div class="col-12">
                  <div class="form-check form-switch">
                    <input v-model="form.inStock" class="form-check-input" type="checkbox" id="inStock">
                    <label class="form-check-label" for="inStock">In Stock</label>
                  </div>
                </div>

                <div class="col-12">
                  <label class="form-label">Description</label>
                  <textarea
                    v-model="form.description"
                    class="form-control"
                    rows="3"
                    maxlength="1000"
                  ></textarea>
                  <div class="form-text">{{ form.description?.length || 0 }}/1000 characters</div>
                </div>
              </div>
            </div>

            <!-- Image Upload -->
            <div class="form-section">
              <h3 class="section-title">
                <i class="fas fa-image"></i>
                Book Cover
              </h3>
              
              <div class="row g-3">
                <div v-if="currentImageUrl" class="col-md-6">
                  <label class="form-label">Current Image</label>
                  <div class="image-preview">
                    <img :src="currentImageUrl" alt="Current image" class="img-fluid">
                  </div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Upload New Image</label>
                  <input
                    ref="imageInput"
                    type="file"
                    class="form-control"
                    accept="image/*"
                    @change="handleImageChange"
                    :class="{ 'is-invalid': errors.image }"
                  >
                  <div v-if="errors.image" class="invalid-feedback">{{ errors.image }}</div>
                  
                  <div v-if="imagePreview" class="mt-2">
                    <div class="image-preview">
                      <img :src="imagePreview" alt="Preview" class="img-fluid">
                      <button type="button" class="btn btn-sm btn-danger remove-btn" @click="removeNewImage">
                        <i class="fas fa-times"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Error Alert -->
            <div v-if="submitError" class="alert alert-danger">
              <i class="fas fa-exclamation-triangle me-2"></i>
              {{ submitError }}
            </div>

            <!-- Actions -->
            <div class="form-actions">
              <button type="submit" class="btn btn-primary" :disabled="submitting">
                <span v-if="submitting" class="spinner-border spinner-border-sm me-2"></span>
                <i v-else class="fas fa-save me-2"></i>
                {{ submitting ? 'Updating...' : 'Update Book' }}
              </button>
              
              <router-link :to="`/books/${id}`" class="btn btn-secondary">
                <i class="fas fa-arrow-left me-2"></i>
                Back
              </router-link>
              
              <button type="button" @click="resetForm" class="btn btn-outline-secondary">
                <i class="fas fa-undo me-2"></i>
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import bookService from '../services/bookService'

export default {
  name: 'EditBook',
  props: ['id'],
  data() {
    return {
      form: {
        title: '',
        author: '',
        isbn: '',
        genre: '',
        price: 0,
        publishedDate: '',
        description: '',
        publisher: '',
        pages: null,
        language: 'English',
        inStock: true,
        stockQuantity: 0
      },
      originalBook: null,
      selectedImage: null,
      imagePreview: null,
      currentImageUrl: null,
      genres: ['Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Sci-Fi', 'Fantasy', 'Biography', 'History', 'Technology', 'Business', 'Self-Help', 'Other'],
      loading: false,
      loadError: null,
      errors: {},
      submitting: false,
      submitError: null
    }
  },
  computed: {
    today() {
      return new Date().toISOString().split('T')[0]
    }
  },
  async mounted() {
    await this.loadBook()
  },
  methods: {
    async loadBook() {
      try {
        this.loading = true
        this.loadError = null
        
        const response = await bookService.getBookById(this.id)
        const book = response.data.data
        
        this.originalBook = { ...book }
        this.form = {
          title: book.title || '',
          author: book.author || '',
          isbn: book.isbn || '',
          genre: book.genre || '',
          price: book.price || 0,
          publishedDate: book.publishedDate ? book.publishedDate.split('T')[0] : '',
          description: book.description || '',
          publisher: book.publisher || '',
          pages: book.pages || null,
          language: book.language || 'English',
          inStock: book.inStock !== undefined ? book.inStock : true,
          stockQuantity: book.stockQuantity || 0
        }

        if (book.image) {
          // Check if image is base64 or file path
          if (book.image.startsWith('data:image')) {
            this.currentImageUrl = book.image
          } else {
            this.currentImageUrl = `http://localhost:5000${book.image}`
          }
        }
      } catch (error) {
        alert('Error loading book data')
        this.loadError = error.response?.status === 404 ? 'Book not found' : 'Failed to load book'
      } finally {
        this.loading = false
      }
    },

    validateForm() {
      this.errors = {}
      
      if (!this.form.title.trim()) this.errors.title = 'Title is required'
      if (!this.form.author.trim()) this.errors.author = 'Author is required'
      if (!this.form.isbn.trim()) this.errors.isbn = 'ISBN is required'
      if (!this.form.genre) this.errors.genre = 'Genre is required'
      if (!this.form.price || this.form.price <= 0) this.errors.price = 'Price must be greater than 0'
      if (!this.form.publishedDate) this.errors.publishedDate = 'Published date is required'
      
      return Object.keys(this.errors).length === 0
    },

    handleImageChange(event) {
      const file = event.target.files[0]
      if (!file) return

      delete this.errors.image

      // Validate file type and size
      if (!file.type.startsWith('image/')) {
        this.errors.image = 'Please select an image file'
        return
      }

      if (file.size > 5 * 1024 * 1024) {
        this.errors.image = 'File size must be less than 5MB'
        return
      }

      this.selectedImage = file
      
      const reader = new FileReader()
      reader.onload = (e) => {
        this.imagePreview = e.target.result
      }
      reader.readAsDataURL(file)
    },

    removeNewImage() {
      this.selectedImage = null
      this.imagePreview = null
      if (this.$refs.imageInput) {
        this.$refs.imageInput.value = ''
      }
      delete this.errors.image
    },

    async submitForm() {
      if (!this.validateForm()) return

      try {
        this.submitting = true
        this.submitError = null

        // Prepare book data
        const bookData = { ...this.form }
        
        // Add base64 image if selected
        if (this.selectedImage) {
          const base64 = await this.convertToBase64(this.selectedImage)
          bookData.image = base64
        }
        
        const response = await bookService.updateBook(this.id, bookData)
        
        // Update current image URL immediately
        if (bookData.image) {
          this.currentImageUrl = bookData.image
        }
        
        // Show success message and redirect
        alert('Book updated successfully!')
        this.$router.push(`/books/${this.id}`)
        
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Error updating book'
        alert(errorMessage)
        
        if (error.response?.status === 401) {
          this.submitError = 'Authentication failed. Please login again.'
          // Redirect to login
          this.$router.push('/login')
        } else if (error.response?.status === 403) {
          this.submitError = 'Access denied. Admin privileges required.'
        } else if (error.response?.data?.errors) {
          this.errors = error.response.data.errors
        } else {
          this.submitError = error.response?.data?.message || 'Failed to update book'
        }
      } finally {
        this.submitting = false
      }
    },

    // Convert file to base64
    convertToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result)
        reader.onerror = error => reject(error)
      })
    },

    resetForm() {
      if (this.originalBook) {
        this.form = {
          title: this.originalBook.title || '',
          author: this.originalBook.author || '',
          isbn: this.originalBook.isbn || '',
          genre: this.originalBook.genre || '',
          price: this.originalBook.price || 0,
          publishedDate: this.originalBook.publishedDate ? this.originalBook.publishedDate.split('T')[0] : '',
          description: this.originalBook.description || '',
          publisher: this.originalBook.publisher || '',
          pages: this.originalBook.pages || null,
          language: this.originalBook.language || 'English',
          inStock: this.originalBook.inStock !== undefined ? this.originalBook.inStock : true,
          stockQuantity: this.originalBook.stockQuantity || 0
        }
      }
      this.errors = {}
      this.submitError = null
      this.removeNewImage()
    }
  }
}
</script>

<style scoped>
/* Page Layout */
.edit-book-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.page-header {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 2rem 0;
  margin-bottom: 2rem;
}

.page-title {
  color: #ffffff;
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

/* Buttons */
.btn-outline-light {
  color: rgba(255, 255, 255, 0.9);
  border: 2px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.btn-outline-light:hover {
  color: #2563EB;
  background: #ffffff;
  border-color: #ffffff;
}

/* Form Styling */
.form-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 2rem;
}

.form-section {
  padding: 2rem;
  border-bottom: 1px solid #f1f3f4;
}

.form-section:last-child {
  border-bottom: none;
}

.section-title {
  color: #374151;
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.section-title i {
  color: #3b82f6;
}

.form-label {
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
}

.form-control, .form-select {
  border: 2px solid #d1d5db;
  border-radius: 12px;
  padding: 0.75rem 1rem;
  transition: all 0.3s ease;
  background: #ffffff;
  color: #1f2937;
}

.form-control:focus, .form-select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  background: #ffffff;
}

.form-control.is-invalid, .form-select.is-invalid {
  border-color: #ef4444;
  background: #fef2f2;
}

.input-group-text {
  background: #f3f4f6;
  border: 2px solid #d1d5db;
  border-radius: 12px 0 0 12px;
  color: #374151;
  font-weight: 600;
}

.input-group .form-control {
  border-left: none;
  border-radius: 0 12px 12px 0;
}

.form-check-input:checked {
  background-color: #3b82f6;
  border-color: #3b82f6;
}

/* Image Preview */
.image-preview {
  max-width: 200px;
  position: relative;
}

.image-preview img {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.remove-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  font-size: 12px;
}

/* Form Actions */
.form-actions {
  padding: 2rem;
  background: #f7fafc;
  display: flex;
  gap: 1rem;
  justify-content: center;
  border-top: 1px solid #e2e8f0;
}

.btn {
  border-radius: 12px;
  font-weight: 600;
  padding: 0.75rem 2rem;
  border: none;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: #ffffff;
  border: none;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  transform: translateY(-2px);
  color: #ffffff;
}

.btn-secondary {
  background: #6b7280;
  color: #ffffff;
  border: none;
}

.btn-outline-secondary {
  background: transparent;
  color: #6b7280;
  border: 2px solid #d1d5db;
}

.btn-outline-secondary:hover {
  background: #f3f4f6;
  color: #374151;
  border-color: #9ca3af;
}

/* Alerts */
.alert {
  border-radius: 12px;
  border: none;
  padding: 1rem 1.5rem;
}

.alert-danger {
  background: linear-gradient(135deg, #fed7d7, #feb2b2);
  color: #742a2a;
}

/* Loading Spinner */
.spinner-border {
  color: #667eea;
}

/* Responsive */
@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .form-section {
    padding: 1.5rem;
  }
  
  .form-actions {
    flex-direction: column;
  }
}
</style>
