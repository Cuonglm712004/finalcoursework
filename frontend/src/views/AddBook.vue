<template>
  <div class="add-book-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="container-fluid">
        <div class="row align-items-center">
          <div class="col">
            <h1 class="page-title">
              <i class="fas fa-plus-circle me-3"></i>
              Add New Book
            </h1>
            <p class="page-subtitle">Add a new book to the inventory</p>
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
          <form @submit.prevent="submitForm" class="form-card">
            <!-- Basic Information -->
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
                  <label class="form-label">Category *</label>
                  <select 
                    v-model="form.category" 
                    class="form-select"
                    :class="{ 'is-invalid': errors.category }"
                    required
                  >
                    <option value="">Select Category</option>
                    <option v-for="category in categories" :key="category" :value="category">
                      {{ category }}
                    </option>
                  </select>
                  <div v-if="errors.category" class="invalid-feedback">{{ errors.category }}</div>
                </div>
              </div>
            </div>

            <!-- Pricing & Inventory -->
            <div class="form-section">
              <h3 class="section-title">
                <i class="fas fa-dollar-sign"></i>
                Pricing & Inventory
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
                    <div v-if="errors.price" class="invalid-feedback">{{ errors.price }}</div>
                  </div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Stock Quantity</label>
                  <input 
                    v-model.number="form.stockQuantity" 
                    type="number" 
                    class="form-control"
                    :class="{ 'is-invalid': errors.stockQuantity }"
                    min="0"
                  >
                  <div v-if="errors.stockQuantity" class="invalid-feedback">{{ errors.stockQuantity }}</div>
                </div>

                <div class="col-12">
                  <div class="form-check">
                    <input 
                      v-model="form.inStock" 
                      type="checkbox" 
                      class="form-check-input"
                      id="inStock"
                    >
                    <label class="form-check-label" for="inStock">
                      Currently in stock
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <!-- Publishing Details -->
            <div class="form-section">
              <h3 class="section-title">
                <i class="fas fa-book-open"></i>
                Publishing Details
              </h3>
              
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Published Date</label>
                  <input 
                    v-model="form.publishedDate" 
                    type="date" 
                    class="form-control"
                    :class="{ 'is-invalid': errors.publishedDate }"
                  >
                  <div v-if="errors.publishedDate" class="invalid-feedback">{{ errors.publishedDate }}</div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Publisher</label>
                  <input 
                    v-model="form.publisher" 
                    type="text" 
                    class="form-control"
                    :class="{ 'is-invalid': errors.publisher }"
                  >
                  <div v-if="errors.publisher" class="invalid-feedback">{{ errors.publisher }}</div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Pages</label>
                  <input 
                    v-model.number="form.pages" 
                    type="number" 
                    class="form-control"
                    :class="{ 'is-invalid': errors.pages }"
                    min="1"
                  >
                  <div v-if="errors.pages" class="invalid-feedback">{{ errors.pages }}</div>
                </div>

                <div class="col-md-6">
                  <label class="form-label">Language</label>
                  <input 
                    v-model="form.language" 
                    type="text" 
                    class="form-control"
                    :class="{ 'is-invalid': errors.language }"
                    placeholder="English"
                  >
                  <div v-if="errors.language" class="invalid-feedback">{{ errors.language }}</div>
                </div>
              </div>
            </div>

            <!-- Description & Image -->
            <div class="form-section">
              <h3 class="section-title">
                <i class="fas fa-image"></i>
                Description & Image
              </h3>
              
              <div class="row g-3">
                <div class="col-12">
                  <label class="form-label">Description</label>
                  <textarea 
                    v-model="form.description" 
                    class="form-control"
                    :class="{ 'is-invalid': errors.description }"
                    rows="4"
                    maxlength="1000"
                    placeholder="Enter book description..."
                  ></textarea>
                  <div v-if="errors.description" class="invalid-feedback">{{ errors.description }}</div>
                  <div class="form-text">{{ form.description?.length || 0 }}/1000 characters</div>
                </div>

                <div class="col-12">
                  <label class="form-label">Book Image</label>
                  <input 
                    @change="handleImageChange"
                    type="file" 
                    class="form-control"
                    :class="{ 'is-invalid': errors.image }"
                    accept="image/*"
                  >
                  <div v-if="errors.image" class="invalid-feedback">{{ errors.image }}</div>
                  <div class="form-text">Upload an image file (JPG, PNG, etc.). Max size: 5MB</div>
                  
                  <!-- Image Preview -->
                  <div v-if="imagePreview" class="image-preview-container mt-3">
                    <div class="image-preview">
                      <img :src="imagePreview" alt="Preview" class="preview-image">
                      <button type="button" @click="removeImage" class="remove-image-btn">
                        <i class="fas fa-times"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="form-actions">
              <button 
                type="submit" 
                class="btn btn-primary btn-lg"
                :disabled="isSubmitting"
              >
                <i v-if="isSubmitting" class="fas fa-spinner fa-spin me-2"></i>
                <i v-else class="fas fa-plus me-2"></i>
                {{ isSubmitting ? 'Adding Book...' : 'Add Book' }}
              </button>
              
              <router-link to="/admin/books" class="btn btn-outline-secondary btn-lg">
                <i class="fas fa-times me-2"></i>Cancel
              </router-link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import bookService from '@/services/bookService'

export default {
  name: 'AddBook',
  data() {
    return {
      form: {
        title: '',
        author: '',
        isbn: '',
        category: '',
        price: '',
        publishedDate: '',
        description: '',
        publisher: '',
        pages: '',
        language: 'English',
        inStock: true,
        stockQuantity: 0
      },
      errors: {},
      isSubmitting: false,
      imageFile: null,
      imagePreview: null,
      categories: [
        'Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Sci-Fi', 
        'Fantasy', 'Biography', 'History', 'Science', 'Technology',
        'Business', 'Self-Help', 'Children', 'Young Adult', 'Other'
      ]
    }
  },
  methods: {
    handleImageChange(event) {
      const file = event.target.files[0]
      if (file) {
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
          this.errors.image = 'Image size must be less than 5MB'
          return
        }
        
        this.imageFile = file
        this.errors.image = null
        
        // Create preview
        const reader = new FileReader()
        reader.onload = (e) => {
          this.imagePreview = e.target.result
        }
        reader.readAsDataURL(file)
      }
    },

    removeImage() {
      this.imageFile = null
      this.imagePreview = null
      // Clear the file input
      const fileInput = document.querySelector('input[type="file"]')
      if (fileInput) {
        fileInput.value = ''
      }
    },
    
    validateForm() {
      this.errors = {}
      
      if (!this.form.title.trim()) this.errors.title = 'Title is required'
      if (!this.form.author.trim()) this.errors.author = 'Author is required'
      if (!this.form.isbn.trim()) this.errors.isbn = 'ISBN is required'
      if (!this.form.category) this.errors.category = 'Category is required'
      if (!this.form.price || this.form.price <= 0) this.errors.price = 'Valid price is required'
      
      return Object.keys(this.errors).length === 0
    },
    
    async submitForm() {
      if (!this.validateForm()) {
        return
      }
      
      try {
        this.isSubmitting = true
        
        const formData = new FormData()
        
        // Add form fields
        Object.keys(this.form).forEach(key => {
          if (this.form[key] !== '' && this.form[key] !== null) {
            formData.append(key, this.form[key])
          }
        })
        
        // Add image if selected
        if (this.imageFile) {
          formData.append('image', this.imageFile)
        }
        
        const response = await bookService.createBook(formData)
        
        // Show success message
        alert('Book added successfully!')
        this.$router.push('/admin/books')
        
      } catch (error) {
        console.error('Error adding book:', error)
        alert(error.response?.data?.message || 'Failed to add book')
        
        if (error.response?.data?.errors) {
          this.errors = error.response.data.errors
        }
      } finally {
        this.isSubmitting = false
      }
    }
  }
}
</script>

<style scoped>
/* Page Header */
.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 0;
  margin-bottom: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
}

.page-subtitle {
  margin: 0.5rem 0 0 0;
  opacity: 0.9;
  font-size: 1.1rem;
}

/* Form Card */
.form-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  padding: 0;
  overflow: hidden;
  margin-bottom: 2rem;
}

/* Form Sections */
.form-section {
  padding: 2rem;
  border-bottom: 1px solid #e9ecef;
}

.form-section:last-child {
  border-bottom: none;
}

.section-title {
  font-size: 1.4rem;
  font-weight: 600;
  color: #495057;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.section-title i {
  color: #667eea;
  font-size: 1.2rem;
}

/* Form Elements */
.form-label {
  font-weight: 600;
  color: #495057;
  margin-bottom: 0.5rem;
}

.form-control, .form-select {
  background-color: #ffffff !important;
  color: #000000 !important;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-control:focus, .form-select:focus {
  background-color: #ffffff !important;
  color: #000000 !important;
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
}

.form-control::placeholder {
  color: #6c757d !important;
}

/* Specific styling for textarea */
textarea.form-control {
  background-color: #ffffff !important;
  color: #000000 !important;
  resize: vertical;
}

textarea.form-control:focus {
  background-color: #ffffff !important;
  color: #000000 !important;
}

.input-group-text {
  background: #f8f9fa;
  border: 2px solid #e9ecef;
  border-right: none;
  font-weight: 600;
  color: #495057;
}

.input-group .form-control {
  border-left: none;
}

.form-check-input:checked {
  background-color: #667eea;
  border-color: #667eea;
}

.form-text {
  font-size: 0.875rem;
  color: #6c757d;
  margin-top: 0.25rem;
}

/* Image Preview */
.image-preview-container {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.image-preview {
  position: relative;
  display: inline-block;
}

.preview-image {
  width: 150px;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.preview-image:hover {
  transform: scale(1.05);
}

.remove-image-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.remove-image-btn:hover {
  background: #c82333;
  transform: scale(1.1);
}

/* Form Actions */
.form-actions {
  padding: 2rem;
  background: #f8f9fa;
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  align-items: center;
}

.btn-lg {
  padding: 0.75rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.btn-outline-secondary {
  border: 2px solid #6c757d;
  color: #6c757d;
  background: transparent;
}

.btn-outline-secondary:hover {
  background: #6c757d;
  color: white;
  transform: translateY(-2px);
}

.btn-outline-light {
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.btn-outline-light:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
}

/* Responsive Design */
@media (max-width: 768px) {
  .page-header {
    padding: 1.5rem 0;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .form-section {
    padding: 1.5rem;
  }
  
  .form-actions {
    padding: 1.5rem;
    flex-direction: column;
  }
  
  .form-actions .btn {
    width: 100%;
  }
}
</style>
