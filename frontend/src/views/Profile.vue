<template>
  <div class="container py-4">
    <!-- Profile Header -->
    <div class="profile-header mb-4">
      <div class="text-center">
        <h1 class="h2 text-white mb-2">
          <i class="fas fa-user-circle me-3"></i>
          Personal Information
        </h1>
        <p class="text-light mb-0">Manage your account information</p>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-2">Loading information...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="alert alert-danger" role="alert">
      <i class="fas fa-exclamation-triangle me-2"></i>
      {{ error }}
    </div>

    <!-- Profile Content -->
    <div v-else class="row justify-content-center">
      <div class="col-lg-8 col-xl-6">
        <!-- User Information Card -->
        <div class="card shadow-sm mb-4">
          <div class="card-header bg-primary text-white">
            <h5 class="card-title mb-0">
              <i class="fas fa-info-circle me-2"></i>
              Account Information
            </h5>
          </div>
          <div class="card-body">
            <div class="row g-4">
              <div class="col-md-6">
                <label class="form-label fw-bold">Username:</label>
                <p class="form-control-plaintext">{{ user.username }}</p>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-bold">Email:</label>
                <p class="form-control-plaintext">{{ user.email }}</p>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-bold">Full Name:</label>
                <p class="form-control-plaintext">{{ user.fullName || 'Not updated' }}</p>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-bold">Phone Number:</label>
                <p class="form-control-plaintext">{{ user.phone || 'Not updated' }}</p>
              </div>
              <div class="col-12">
                <label class="form-label fw-bold">Address:</label>
                <p class="form-control-plaintext">{{ user.address || 'Not updated' }}</p>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-bold">Role:</label>
                <div class="mt-2">
                  <span class="badge bg-info">{{ user.role === 'admin' ? 'Administrator' : 'Customer' }}</span>
                </div>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-bold">Registration Date:</label>
                <p class="form-control-plaintext">{{ formatDate(user.createdAt) }}</p>
              </div>
            </div>

            <hr class="my-4">

            <div class="d-flex gap-3 flex-wrap justify-content-center">
              <button 
                @click="showUpdateModal" 
                class="btn btn-primary"
                type="button"
              >
                <i class="fas fa-edit me-2"></i>
                Update Information
              </button>
              
              <button 
                @click="showChangePasswordModal" 
                class="btn btn-warning"
                type="button"
              >
                <i class="fas fa-key me-2"></i>
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Update Profile Modal -->
    <div
      class="modal fade"
      id="updateProfileModal"
      tabindex="-1"
      aria-labelledby="updateProfileModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg">
        <div class="modal-content update-modal">
          <div class="modal-header update-modal-header">
            <h5 class="modal-title" id="updateProfileModalLabel">
              <i class="fas fa-edit me-2"></i>
              Update Personal Information
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body update-modal-body">
            <form @submit.prevent="updateProfile">
              <div class="row g-4">
                <div class="col-md-6">
                  <label for="fullName" class="form-label update-label">
                    <i class="fas fa-user me-2"></i>
                    Full Name
                  </label>
                  <input 
                    v-model="updateForm.fullName" 
                    type="text" 
                    class="form-control update-input" 
                    id="fullName"
                    placeholder="Enter full name"
                  >
                </div>
                <div class="col-md-6">
                  <label for="phone" class="form-label update-label">
                    <i class="fas fa-phone me-2"></i>
                    Phone Number
                  </label>
                  <input 
                    v-model="updateForm.phone" 
                    type="tel" 
                    class="form-control update-input" 
                    id="phone"
                    placeholder="Enter phone number"
                  >
                </div>
                <div class="col-12">
                  <label for="address" class="form-label update-label">
                    <i class="fas fa-map-marker-alt me-2"></i>
                    Address
                  </label>
                  <textarea 
                    v-model="updateForm.address" 
                    class="form-control update-input" 
                    id="address" 
                    rows="4"
                    placeholder="Enter detailed address"
                  ></textarea>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer update-modal-footer">
            <button type="button" class="btn btn-cancel" data-bs-dismiss="modal">
              <i class="fas fa-times me-2"></i>
              Cancel
            </button>
            <button 
              @click="updateProfile" 
              type="button" 
              class="btn btn-save"
              :disabled="updating"
            >
              <span v-if="updating" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="fas fa-save me-2"></i>
              {{ updating ? 'Updating...' : 'Save Changes' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Change Password Modal -->
    <div
      class="modal fade"
      id="changePasswordModal"
      tabindex="-1"
      aria-labelledby="changePasswordModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog">
        <div class="modal-content update-modal">
          <div class="modal-header update-modal-header">
            <h5 class="modal-title" id="changePasswordModalLabel">
              <i class="fas fa-key me-2"></i>
              Change Password
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body update-modal-body">
            <form @submit.prevent="changePassword">
              <div class="mb-4">
                <label for="currentPassword" class="form-label update-label">
                  <i class="fas fa-lock me-2"></i>
                  Current Password
                </label>
                <input 
                  v-model="passwordForm.currentPassword" 
                  type="password" 
                  class="form-control update-input" 
                  id="currentPassword"
                  required
                  placeholder="Enter current password"
                >
              </div>
              <div class="mb-4">
                <label for="newPassword" class="form-label update-label">
                  <i class="fas fa-key me-2"></i>
                  New Password
                </label>
                <input 
                  v-model="passwordForm.newPassword" 
                  type="password" 
                  class="form-control update-input" 
                  id="newPassword"
                  required
                  minlength="6"
                  placeholder="Enter new password (minimum 6 characters)"
                >
              </div>
              <div class="mb-4">
                <label for="confirmPassword" class="form-label update-label">
                  <i class="fas fa-check-circle me-2"></i>
                  Confirm New Password
                </label>
                <input 
                  v-model="passwordForm.confirmPassword" 
                  type="password" 
                  class="form-control update-input" 
                  id="confirmPassword"
                  required
                  placeholder="Re-enter new password"
                >
              </div>
            </form>
          </div>
          <div class="modal-footer update-modal-footer">
            <button type="button" class="btn btn-cancel" data-bs-dismiss="modal">
              <i class="fas fa-times me-2"></i>
              Cancel
            </button>
            <button 
              @click="changePassword" 
              type="button" 
              class="btn btn-save"
              :disabled="changingPassword"
            >
              <span v-if="changingPassword" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="fas fa-key me-2"></i>
              {{ changingPassword ? 'Changing...' : 'Change Password' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Modal } from 'bootstrap'
import userService from '@/services/userService'

export default {
  name: 'Profile',
  data() {
    return {
      user: {},
      stats: {},
      loading: false,
      error: null,
      updating: false,
      changingPassword: false,
      updateProfileModal: null,
      changePasswordModal: null,
      updateForm: {
        fullName: '',
        phone: '',
        address: ''
      },
      passwordForm: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }
    }
  },
  async mounted() {
    // Initialize modals
    this.updateProfileModal = new Modal(document.getElementById('updateProfileModal'))
    this.changePasswordModal = new Modal(document.getElementById('changePasswordModal'))
    
    await this.loadUserProfile()
  },
  methods: {
    async loadUserProfile() {
      try {
        this.loading = true
        this.error = null
        
        // Try to get fresh data from API first
        try {
          const response = await userService.getProfile()
          this.user = response
          
          // Also update localStorage with fresh data
          localStorage.setItem('user', JSON.stringify(response))
        } catch (apiError) {
          // If API fails, fall back to localStorage
          console.warn('API call failed, using localStorage:', apiError)
          const userData = JSON.parse(localStorage.getItem('user') || '{}')
          
          // Add createdAt if not exists (use current date for new accounts)
          if (!userData.createdAt) {
            userData.createdAt = new Date().toISOString()
            localStorage.setItem('user', JSON.stringify(userData))
          }
          
          this.user = userData
        }
        
        // Populate update form with current values
        this.updateForm = {
          fullName: this.user.fullName || '',
          phone: this.user.phone || '',
          address: this.user.address || ''
        }
        
        // Load order stats if customer
        if (this.user.role === 'customer') {
          // Order management removed - set default stats
          this.stats = {
            totalPurchases: 0,
            favoriteGenre: 'N/A'
          }
        }
      } catch (error) {
        console.error('Error loading profile:', error)
        this.error = 'Unable to load profile information. Please try again!'
      } finally {
        this.loading = false
      }
    },

    showUpdateModal() {
      // Initialize form with current data
      this.updateForm = {
        fullName: this.user.fullName || '',
        phone: this.user.phone || '',
        address: this.user.address || ''
      }
      this.updateProfileModal.show()
    },
    
    showChangePasswordModal() {
      this.changePasswordModal.show()
    },
    
    async updateProfile() {
      try {
        this.updating = true
        
        // Validate form data
        if (!this.updateForm.fullName || this.updateForm.fullName.trim() === '') {
          this.showAlert('Please enter full name!', 'danger')
          return
        }
        
        // Call API to update profile
        const response = await userService.updateProfile({
          fullName: this.updateForm.fullName.trim(),
          phone: this.updateForm.phone.trim(),
          address: this.updateForm.address.trim()
        })
        
        // Update user data in component and localStorage
        this.user = response.user
        localStorage.setItem('user', JSON.stringify(response.user))
        
        this.showAlert('Profile updated successfully!', 'success')
        this.updateProfileModal.hide()
      } catch (error) {
        console.error('Error updating profile:', error)
        let errorMessage = 'Unable to update information. Please try again!'
        
        if (error.response && error.response.data && error.response.data.message) {
          errorMessage = error.response.data.message
        }
        
        this.showAlert(errorMessage, 'danger')
      } finally {
        this.updating = false
      }
    },
    
    async changePassword() {
      try {
        // Validate passwords match
        if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
          this.showAlert('Password confirmation does not match!', 'danger')
          return
        }
        
        if (this.passwordForm.newPassword.length < 6) {
          this.showAlert('New password must be at least 6 characters!', 'danger')
          return
        }
        
        this.changingPassword = true
        
        // Call API to change password
        await userService.changePassword({
          currentPassword: this.passwordForm.currentPassword,
          newPassword: this.passwordForm.newPassword
        })
        
        this.showAlert('Password changed successfully!', 'success')
        this.changePasswordModal.hide()
        
        // Reset form
        this.passwordForm = {
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        }
      } catch (error) {
        console.error('Error changing password:', error)
        
        let errorMessage = 'Unable to change password. Please try again!'
        if (error.response && error.response.data && error.response.data.message) {
          errorMessage = error.response.data.message
        }
        
        this.showAlert(errorMessage, 'danger')
      } finally {
        this.changingPassword = false
      }
    },
    
    formatPrice(price) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(price)
    },
    
    formatDate(date) {
      if (!date) return 'N/A'
      return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    
    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'USD'
      }).format(price)
    },
    
    showAlert(message, type) {
      // Create and show alert
      const alertDiv = document.createElement('div')
      alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`
      alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;'
      alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      `
      
      document.body.appendChild(alertDiv)
      
      // Auto remove after 3 seconds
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
.container {
  background: #F8FAFC;
  min-height: 100vh;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.profile-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
  border-radius: 20px;
  color: white;
  margin-bottom: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.card {
  border: none;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

.card-header {
  padding: 1.5rem 2rem;
  border: none;
  font-weight: 600;
}

.card-header.bg-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
}

.card-header.bg-success {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%) !important;
}

.card-body {
  padding: 2rem;
}

.form-control-plaintext {
  background: #F8FAFC;
  border: 2px solid #E2E8F0;
  border-radius: 12px;
  padding: 0.75rem 1rem;
  margin: 0;
  color: #374151;
  font-weight: 500;
}

.stat-item {
  padding: 1.2rem;
  background: linear-gradient(135deg, #F8FAFC, #FFFFFF);
  border-radius: 15px;
  border-left: 4px solid #667eea;
  transition: all 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.btn {
  border-radius: 12px;
  font-weight: 600;
  padding: 0.75rem 2rem;
  transition: all 0.3s ease;
  border: none;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.btn-warning {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  box-shadow: 0 8px 25px rgba(245, 87, 108, 0.3);
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
}

.modal-content {
  border: none;
  border-radius: 20px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

.modal-header {
  background: linear-gradient(135deg, #F8FAFC, #E2E8F0);
  border: none;
  border-radius: 20px 20px 0 0;
  padding: 1.5rem 2rem;
}

.form-control {
  border-radius: 12px;
  border: 2px solid #E2E8F0;
  transition: all 0.3s ease;
  padding: 0.75rem 1rem;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

.badge {
  padding: 0.5rem 1rem;
  border-radius: 12px;
  font-weight: 600;
}

.alert {
  border: none;
  border-radius: 15px;
  padding: 1rem 1.5rem;
}

/* Update Modal Styling */
.update-modal .modal-content {
  border: none;
  border-radius: 25px;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
  background: linear-gradient(145deg, #ffffff, #f8fafc);
}

.update-modal-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border: none;
  position: relative;
}

.update-modal-header::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 100%;
  height: 20px;
  background: linear-gradient(145deg, transparent, rgba(102, 126, 234, 0.1));
}

.update-modal-header .modal-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.update-modal-body {
  padding: 2.5rem;
  background: #ffffff;
}

.update-label {
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.75rem;
  font-size: 1rem;
}

.update-label i {
  color: #667eea;
  width: 20px;
}

.update-input {
  border: 2px solid #e2e8f0;
  border-radius: 15px;
  padding: 1rem 1.25rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f8fafc;
  color: #1a202c;
}

.update-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.25rem rgba(102, 126, 234, 0.2);
  background: #ffffff;
  color: #1a202c;
  transform: translateY(-2px);
}

.update-input:hover {
  border-color: #a5b4fc;
  background: #ffffff;
  color: #1a202c;
}

.update-modal-footer {
  padding: 2rem 2.5rem;
  background: linear-gradient(145deg, #f8fafc, #e2e8f0);
  border: none;
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

.btn-cancel {
  background: linear-gradient(135deg, #64748b, #475569);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-cancel:hover {
  background: linear-gradient(135deg, #475569, #334155);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(71, 85, 105, 0.3);
  color: white;
}

.btn-save {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-save:hover {
  background: linear-gradient(135deg, #5a6fd8, #6a4190);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  color: white;
}

.btn-save:disabled {
  opacity: 0.7;
  transform: none;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .profile-header {
    padding: 1.5rem;
    margin-bottom: 1.5rem;
  }
  
  .card-body {
    padding: 1.5rem;
  }
  
  .d-flex.gap-3 {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
    margin-bottom: 0.5rem;
  }
  
  .stat-item {
    padding: 1rem;
  }
}
</style>
