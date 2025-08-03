<template>
  <div id="app">
    <!-- Navigation Bar -->
    <nav class="navbar navbar-expand-lg">
      <div class="container">
        <router-link class="navbar-brand" to="/">
          <div class="brand-wrapper">
            <div class="brand-icon">
              <i class="fas fa-book-open"></i>
            </div>
            <span class="brand-text">Bookstore Management</span>
          </div>
        </router-link>
        
        <button 
          class="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/" active-class="active">
                <span>Home</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!isAdmin">
              <router-link class="nav-link" to="/books" active-class="active">
                <span>Books</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="isAdmin">
              <router-link class="nav-link" to="/admin/books" active-class="active">
                <span>Books</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="isLoggedIn && !isAdmin">
              <router-link class="nav-link" to="/cart" active-class="active">
                <span>Cart</span>
              </router-link>
            </li>
            <!-- Admin Menu -->
            <li class="nav-item dropdown" v-if="isLoggedIn && isAdmin">
              <a 
                class="nav-link dropdown-toggle" 
                href="#" 
                role="button" 
                data-bs-toggle="dropdown" 
                aria-expanded="false"
                @click.prevent="toggleAdminDropdown"
              >
                <span>Management</span>
              </a>
              <ul class="dropdown-menu" :class="{ 'show': adminDropdownOpen }">
                <li><router-link class="dropdown-item" to="/add-book">
                  <i class="fas fa-plus me-2"></i>
                  Add New Book
                </router-link></li>
              </ul>
            </li>
            <li class="nav-item" v-if="!isLoggedIn">
              <router-link class="nav-link" to="/login" active-class="active">
                <span>Login</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!isLoggedIn">
              <router-link class="nav-link" to="/register" active-class="active">
                <span>Register</span>
              </router-link>
            </li>
            <li class="nav-item dropdown" v-if="isLoggedIn">
              <a 
                class="nav-link dropdown-toggle" 
                href="#" 
                role="button" 
                data-bs-toggle="dropdown" 
                aria-expanded="false"
                @click.prevent="toggleDropdown"
              >
                <span>{{ displayName }}</span>
              </a>
              <ul class="dropdown-menu" :class="{ 'show': dropdownOpen }">
                <li><a class="dropdown-item" href="#" @click.prevent="goToProfile">
                  <i class="fas fa-user me-2"></i>
                  View Profile
                </a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="#" @click.prevent="logout">
                  <i class="fas fa-sign-out-alt me-2"></i>
                  Logout
                </a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      currentUser: null,
      dropdownOpen: false,
      adminDropdownOpen: false
    }
  },
  computed: {
    isLoggedIn() {
      return !!this.currentUser && !!localStorage.getItem('token');
    },
    isAdmin() {
      return this.currentUser && this.currentUser.role === 'admin';
    },
    displayName() {
      if (!this.currentUser) return 'User';
      // If fullName exists and is not empty, use it; otherwise use username
      return this.currentUser.fullName && this.currentUser.fullName.trim() 
        ? this.currentUser.fullName 
        : this.currentUser.username || 'User';
    }
  },
  methods: {
    toggleDropdown() {
      this.dropdownOpen = !this.dropdownOpen;
      this.adminDropdownOpen = false; // Close admin dropdown when opening user dropdown
    },
    toggleAdminDropdown() {
      this.adminDropdownOpen = !this.adminDropdownOpen;
      this.dropdownOpen = false; // Close user dropdown when opening admin dropdown
    },
    goToProfile() {
      this.dropdownOpen = false;
      this.$router.push('/profile');
    },
    logout() {
      this.dropdownOpen = false;
      this.adminDropdownOpen = false;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      this.currentUser = null;
      this.$router.push('/login');
    },
    checkAuth() {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      if (token && user) {
        this.currentUser = JSON.parse(user);
      } else {
        this.currentUser = null;
      }
    }
  },
  mounted() {
    this.checkAuth();
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) {
        this.dropdownOpen = false;
        this.adminDropdownOpen = false;
      }
    });
  },
  watch: {
    $route() {
      this.checkAuth();
    }
  }
}
</script>

<style>
/* Global Styles */
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.main-content {
  flex: 1;
  padding: 0;
}

/* Navigation Styles */
.navbar {
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid #e5e7eb;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

/* Brand Styles */
.navbar-brand {
  text-decoration: none;
  padding: 0;
}

.brand-wrapper {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  width: 40px;
  height: 40px;
  background: #3b82f6;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.brand-icon i {
  font-size: 1.2rem;
  color: #ffffff;
}

.brand-text {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  letter-spacing: -0.025em;
}

.navbar-brand:hover .brand-icon {
  background: #2563eb;
}

.navbar-brand:hover .brand-text {
  color: #3b82f6;
}

/* Navigation Links */
.navbar-nav {
  gap: 0.25rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem !important;
  border-radius: 6px;
  font-weight: 500;
  color: #4b5563 !important;
  transition: all 0.2s ease;
  text-decoration: none;
}

.nav-link i {
  font-size: 1rem;
  color: inherit;
}

.nav-link span {
  font-size: 0.875rem;
  color: inherit;
}

.nav-link:hover {
  background: #f3f4f6;
  color: #1f2937 !important;
}

.nav-link.active {
  background: #3b82f6;
  color: #ffffff !important;
  font-weight: 600;
}

.nav-link.active i,
.nav-link.active span {
  color: #ffffff !important;
}

/* Mobile Toggle */
.navbar-toggler {
  border: 1px solid #d1d5db;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  background: #ffffff;
}

.navbar-toggler:focus {
  box-shadow: 0 0 0 2px #3b82f6;
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%2875, 85, 99, 1%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
}

/* Dropdown Styling */
.navbar .dropdown-menu {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  padding: 0.5rem 0;
  margin-top: 0.25rem;
  min-width: 180px;
  right: 0 !important;
  left: auto !important;
}

.navbar .dropdown-item {
  padding: 0.5rem 1rem;
  color: #1f2937;
  font-weight: 500;
  transition: all 0.2s ease;
  border-radius: 0;
  margin: 0;
  font-size: 0.875rem;
  text-decoration: none;
}

.navbar .dropdown-item:hover {
  background: #f3f4f6;
  color: #3b82f6;
}

.navbar .dropdown-item i {
  width: 16px;
  color: #6b7280;
  font-size: 0.875rem;
}

.navbar .dropdown-item:hover i {
  color: #3b82f6;
}

.navbar .dropdown-divider {
  margin: 0.5rem 0;
  border-color: #e5e7eb;
}

.navbar .dropdown-toggle::after {
  margin-left: 0.5rem;
  color: inherit;
}

.nav-link.dropdown-toggle {
  color: #4b5563 !important;
}

.nav-link.dropdown-toggle:hover {
  color: #1f2937 !important;
}

/* Responsive Design */
@media (max-width: 991px) {
  .navbar-nav {
    margin-top: 1rem;
    gap: 0.5rem;
  }
  
  .nav-link {
    border-radius: 6px;
    margin-bottom: 0.25rem;
  }
  
  .brand-text {
    font-size: 1.25rem;
  }
  
  .brand-icon {
    width: 36px;
    height: 36px;
  }
  
  .navbar .dropdown-menu {
    position: static !important;
    float: none;
    width: auto;
    margin-top: 0;
    background-color: #ffffff;
    border: 0;
    box-shadow: none;
    right: auto !important;
    left: auto !important;
  }
}

@media (max-width: 576px) {
  .brand-wrapper {
    gap: 0.5rem;
  }
  
  .brand-text {
    font-size: 1.125rem;
  }
  
  .brand-icon {
    width: 32px;
    height: 32px;
  }
  
  .brand-icon i {
    font-size: 1rem;
  }
}
</style>
