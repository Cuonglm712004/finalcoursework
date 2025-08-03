<template>
  <div class="admin-dashboard">
    <!-- Modern Header -->
    <div class="dashboard-header">
      <div class="container-fluid">
        <div class="header-content">
          <div class="header-left">
            <div class="welcome-section">
              <h1 class="dashboard-title">Hello, {{ currentUser?.username }}!</h1>
              <p class="dashboard-subtitle">Welcome back to the admin dashboard</p>
            </div>
          </div>
          <div class="header-right">
            <div class="date-time">
              <div class="current-date">{{ currentDate }}</div>
              <div class="current-time">{{ currentTime }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Management Actions -->
    <div class="container-fluid">
      <div class="management-section">
        <div class="section-title">
          <h2>System Management</h2>
          <p>Quick access to main management features</p>
        </div>
        
        <div class="row g-4">
          <div class="col-xl-6 col-lg-6 col-md-12">
            <div class="management-card" @click="goToBookManagement">
              <div class="card-icon books-icon">
                <i class="fas fa-book"></i>
              </div>
              <div class="card-content">
                <h3>Book Management</h3>
                <p>Add, edit, delete and manage book information</p>
              </div>
              <div class="card-arrow">
                <i class="fas fa-chevron-right"></i>
              </div>
            </div>
          </div>

          <div class="col-xl-6 col-lg-6 col-md-12">
            <div class="management-card" @click="goToAddBook">
              <div class="card-icon add-icon">
                <i class="fas fa-plus"></i>
              </div>
              <div class="card-content">
                <h3>Add New Book</h3>
                <p>Add new books to the system inventory</p>
              </div>
              <div class="card-arrow">
                <i class="fas fa-chevron-right"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminDashboard',
  data() {
    return {
      currentDate: '',
      currentTime: '',
      timeInterval: null
    }
  },
  computed: {
    currentUser() {
      return JSON.parse(localStorage.getItem('user') || '{}')
    }
  },
  mounted() {
    this.updateDateTime()
    this.timeInterval = setInterval(this.updateDateTime, 1000)
  },
  beforeUnmount() {
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
    }
  },
  methods: {
    updateDateTime() {
      const now = new Date()
      this.currentDate = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      this.currentTime = now.toLocaleTimeString('en-US')
    },

    goToBookManagement() {
      this.$router.push('/admin/books')
    },

    goToAddBook() {
      this.$router.push('/add-book')
    },

    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'USD'
      }).format(price)
    }
  }
}
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

/* Modern Header */
.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 3rem 0;
  position: relative;
  overflow: hidden;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  z-index: 1;
}

.welcome-section h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
}

.dashboard-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0.5rem 0 0 0;
  font-weight: 400;
}

.date-time {
  text-align: right;
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem 1.5rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.current-date {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.current-time {
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffd700;
}

/* Sections */
.container-fluid {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.management-section {
  margin-bottom: 3rem;
  margin-top: 4rem;
}

.section-title {
  text-align: center;
  margin-bottom: 2.5rem;
}

.section-title h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
}

.section-title p {
  font-size: 1.1rem;
  color: #718096;
  margin: 0.5rem 0 0 0;
}

/* Management Cards - using Bootstrap Grid */
.management-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  gap: 1.5rem;
  position: relative;
  overflow: hidden;
}

.management-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(102, 126, 234, 0.05) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.management-card:hover::before {
  opacity: 1;
}

.management-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  border-color: #667eea;
}

.card-icon {
  width: 70px;
  height: 70px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: white;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.books-icon { background: linear-gradient(135deg, #667eea, #764ba2); }
.add-icon { background: linear-gradient(135deg, #43e97b, #38f9d7); }

.card-content {
  flex: 1;
  position: relative;
  z-index: 1;
}

.card-content h3 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 0.5rem 0;
}

.card-content p {
  font-size: 0.95rem;
  color: #718096;
  margin: 0 0 1rem 0;
  line-height: 1.5;
}

.card-arrow {
  color: #cbd5e0;
  font-size: 1.2rem;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

.management-card:hover .card-arrow {
  color: #667eea;
  transform: translateX(5px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .container-fluid {
    padding: 0 1rem;
  }
  
  .dashboard-header {
    padding: 2rem 0;
  }
  
  .header-content {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }
  
  .welcome-section h1 {
    font-size: 2rem;
  }
  
  .management-card {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .card-content {
    text-align: center;
  }
}

@media (max-width: 480px) {
  .management-card {
    padding: 1.5rem;
  }
  
  .section-title h2 {
    font-size: 1.5rem;
  }
}
</style>