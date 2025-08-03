<template>
  <div class="register-container">
    <div class="modern-container">
      <div class="modern-card register-card">
        <div class="modern-card-header register-header">
          <div class="register-icon">
            <i class="fas fa-user-plus"></i>
          </div>
          <h2 class="modern-text-2xl modern-font-semibold modern-text-center">
            Create Account
          </h2>
          <p class="modern-text-center modern-text-gray-600">
            Join our bookstore community
          </p>
        </div>

        <div class="modern-card-body">
          <form @submit.prevent="register" class="register-form">
            <div class="modern-form-group">
              <label for="username" class="modern-label">
                <i class="fas fa-user modern-mr-2"></i>
                Username
              </label>
              <input
                type="text"
                id="username"
                v-model="registerForm.username"
                class="modern-input"
                placeholder="Enter username"
                required
              />
            </div>

            <div class="modern-form-group">
              <label for="email" class="modern-label">
                <i class="fas fa-envelope modern-mr-2"></i>
                Email
              </label>
              <input
                type="email"
                id="email"
                v-model="registerForm.email"
                class="modern-input"
                placeholder="Enter email address"
                required
              />
            </div>

            <div class="modern-form-group">
              <label for="password" class="modern-label">
                <i class="fas fa-lock modern-mr-2"></i>
                Password
              </label>
              <input
                type="password"
                id="password"
                v-model="registerForm.password"
                class="modern-input"
                placeholder="Enter password (min 6 characters)"
                minlength="6"
                required
              />
            </div>

            <div class="modern-form-group">
              <label for="confirmPassword" class="modern-label">
                <i class="fas fa-check-circle modern-mr-2"></i>
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                v-model="registerForm.confirmPassword"
                class="modern-input"
                placeholder="Confirm your password"
                required
              />
            </div>

            <button 
              type="submit" 
              class="modern-btn modern-btn-primary modern-w-full modern-btn-lg" 
              :disabled="loading || !isPasswordMatch"
            >
              <span v-if="loading" class="modern-spinner modern-mr-2"></span>
              <i v-else class="fas fa-user-plus modern-mr-2"></i>
              {{ loading ? 'Creating Account...' : 'Create Account' }}
            </button>

            <div v-if="!isPasswordMatch && registerForm.confirmPassword" class="modern-alert modern-alert-warning modern-mt-4">
              <i class="fas fa-exclamation-triangle modern-mr-2"></i>
              Passwords do not match
            </div>

            <div v-if="error" class="modern-alert modern-alert-error modern-mt-4">
              <i class="fas fa-exclamation-circle modern-mr-2"></i>
              {{ error }}
            </div>

            <div v-if="success" class="modern-alert modern-alert-success modern-mt-4">
              <i class="fas fa-check-circle modern-mr-2"></i>
              {{ success }}
            </div>
          </form>
        </div>

        <div class="modern-card-footer">
          <p class="modern-text-center modern-text-gray-600">
            Already have an account? 
            <router-link to="/login" class="modern-link">
              Sign in here
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import userService from '@/services/userService'

export default {
  name: 'Register',
  data() {
    return {
      registerForm: {
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      loading: false,
      error: '',
      success: ''
    }
  },
  computed: {
    isPasswordMatch() {
      return this.registerForm.password === this.registerForm.confirmPassword
    }
  },
  mounted() {
    // If user is already logged in, redirect to home
    if (localStorage.getItem('token')) {
      this.$router.push('/')
    }
  },
  methods: {
    async register() {
      this.loading = true
      this.error = ''
      this.success = ''
      
      // Validate password match
      if (!this.isPasswordMatch) {
        this.error = 'Passwords do not match'
        this.loading = false
        return
      }

      try {
        const userData = {
          username: this.registerForm.username,
          email: this.registerForm.email,
          password: this.registerForm.password
        }
        
        await userService.register(userData)
        
        this.success = 'Account created successfully! Redirecting to login...'
        
        // Redirect to login after success
        setTimeout(() => {
          this.$router.push('/login')
        }, 2000)
        
      } catch (error) {
        this.error = error.response?.data?.message || 'Registration failed. Please try again.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  background: var(--gray-50);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.register-card {
  max-width: 500px;
  width: 100%;
  margin: 0 auto;
}

.register-header {
  text-align: center;
  margin-bottom: var(--space-6);
}

.register-icon {
  margin-bottom: var(--space-4);
}

.register-icon i {
  font-size: 3rem;
  color: var(--primary-500);
  background: var(--primary-50);
  padding: var(--space-6);
  border-radius: 50%;
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.modern-w-full {
  width: 100%;
}

.modern-mr-2 {
  margin-right: var(--space-2);
}

.modern-mt-4 {
  margin-top: var(--space-4);
}

.modern-link {
  color: var(--primary-500);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}

.modern-link:hover {
  color: var(--primary-600);
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 480px) {
  .register-container {
    padding: var(--space-3);
  }
  
  .register-card {
    max-width: 100%;
  }
}
</style>
