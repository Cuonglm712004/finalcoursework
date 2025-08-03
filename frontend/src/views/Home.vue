<template>
  <div class="home-container">
    <!-- Modern Hero Section -->
    <div class="modern-hero">
      <div class="modern-container">
        <div class="modern-hero-content">
          <div class="modern-hero-icon">
            <i class="fas fa-book-open"></i>
          </div>
          
          <h1 class="modern-hero-title">
            Bookstore Management
          </h1>
          
          <p class="modern-hero-subtitle">
            Smart bookstore management with modern technology
          </p>
          
          <!-- Hero Actions -->
          <div class="modern-hero-actions">
            <button 
              @click="navigateToBooks" 
              class="modern-btn modern-btn-primary modern-btn-lg"
            >
              <i class="fas fa-compass"></i>
              {{ isAuthenticated ? 'Browse Books' : 'Explore Collection' }}
            </button>
            
            <button 
              v-if="isAuthenticated"
              @click="navigateToCart" 
              class="modern-btn modern-btn-secondary modern-btn-lg"
            >
              <i class="fas fa-shopping-cart"></i>
              View Cart
            </button>

            <button 
              v-if="!isAuthenticated"
              @click="navigateToLogin" 
              class="modern-btn modern-btn-secondary modern-btn-lg"
            >
              <i class="fas fa-sign-in-alt"></i>
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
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
  mounted() {
    // Redirect admin users to admin dashboard
    if (this.isAuthenticated && this.isAdmin) {
      this.$router.push('/admin')
    }
  },
  methods: {
    navigateToBooks() {
      this.$router.push('/books')
    },
    
    navigateToCart() {
      this.$router.push('/cart')
    },
    
    navigateToLogin() {
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background: var(--gray-50);
}

/* Modern Hero */
.modern-hero {
  background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-600) 100%);
  padding: var(--space-12) 0;
  margin-bottom: var(--space-12);
}

.modern-hero-content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.modern-hero-icon {
  margin-bottom: var(--space-6);
}

.modern-hero-icon i {
  font-size: 4rem;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  padding: var(--space-8);
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.modern-hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: var(--space-4);
  line-height: 1.1;
}

.modern-hero-subtitle {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: var(--space-8);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.modern-hero-actions {
  display: flex;
  gap: var(--space-4);
  justify-content: center;
  flex-wrap: wrap;
}

/* Responsive */
@media (max-width: 768px) {
  .modern-hero-title {
    font-size: 2.5rem;
  }
  
  .modern-hero-subtitle {
    font-size: 1.125rem;
  }
  
  .modern-hero-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
