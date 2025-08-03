<template>
  <div class="login-container">
    <div class="modern-container">
      <div class="modern-card login-card">
        <div class="modern-card-header login-header">
          <div class="login-icon">
            <i class="fas fa-sign-in-alt"></i>
          </div>
          <h2 class="modern-text-2xl modern-font-semibold modern-text-center">
            Welcome Back
          </h2>
          <p class="modern-text-center modern-text-gray-600">
            Sign in to your account
          </p>
        </div>

        <div class="modern-card-body">
          <form @submit.prevent="login" class="login-form">
            <div class="modern-form-group">
              <label for="username" class="modern-label">
                <i class="fas fa-user modern-mr-2"></i>
                Username or Email
              </label>
              <input
                type="text"
                id="username"
                v-model="loginForm.username"
                class="modern-input"
                placeholder="Enter username or email"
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
                v-model="loginForm.password"
                class="modern-input"
                placeholder="Enter password"
                required
              />
            </div>

            <button 
              type="submit" 
              class="modern-btn modern-btn-primary modern-w-full modern-btn-lg" 
              :disabled="loading"
            >
              <span v-if="loading" class="modern-spinner modern-mr-2"></span>
              <i v-else class="fas fa-sign-in-alt modern-mr-2"></i>
              {{ loading ? 'Signing In...' : 'Sign In' }}
            </button>

            <div v-if="error" class="modern-alert modern-alert-error modern-mt-4">
              <i class="fas fa-exclamation-circle modern-mr-2"></i>
              {{ error }}
            </div>
          </form>
        </div>

        <div class="modern-card-footer">
          <p class="modern-text-center modern-text-gray-600">
            Don't have an account? 
            <router-link to="/register" class="modern-link">
              Create one now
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
  name: 'Login',
  data() {
    return {
      loginForm: {
        username: '',
        password: ''
      },
      loading: false,
      error: ''
    }
  },
  mounted() {
    // If user is already logged in, redirect based on role
    if (localStorage.getItem('token')) {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      if (user.role === 'admin') {
        this.$router.push('/admin')
      } else {
        this.$router.push('/')
      }
    }
  },
  methods: {
    async login() {
      this.loading = true
      this.error = ''
      
      try {
        const response = await userService.login(this.loginForm)
        
        // Store token and user data
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        
        // Redirect based on user role
        if (response.user.role === 'admin') {
          this.$router.push('/admin')
        } else {
          this.$router.push('/')
        }
      } catch (error) {
        this.error = error.response?.data?.message || 'Login failed. Please try again.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: var(--gray-50);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.login-card {
  max-width: 450px;
  width: 100%;
  margin: 0 auto;
}

.login-header {
  text-align: center;
  margin-bottom: var(--space-6);
}

.login-icon {
  margin-bottom: var(--space-4);
}

.login-icon i {
  font-size: 3rem;
  color: var(--primary-500);
  background: var(--primary-50);
  padding: var(--space-6);
  border-radius: 50%;
}

.login-form {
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
  .login-container {
    padding: var(--space-3);
  }
  
  .login-card {
    max-width: 100%;
  }
}
</style>
