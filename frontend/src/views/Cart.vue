<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1 class="h2 text-dark mb-0">
        <i class="fas fa-shopping-cart me-2"></i>
        Your Cart
      </h1>
      <router-link to="/books" class="btn btn-outline-primary">
        <i class="fas fa-arrow-left me-1"></i>
        Continue Shopping
      </router-link>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-2">Loading cart...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="alert alert-danger" role="alert">
      <i class="fas fa-exclamation-triangle"></i>
      {{ error }}
    </div>

    <!-- Empty Cart -->
    <div v-else-if="!cart.items || cart.items.length === 0" class="text-center py-5">
      <div class="mb-4">
        <i class="fas fa-shopping-cart fa-4x text-muted mb-3"></i>
        <h3 class="text-muted">Empty Cart</h3>
        <p class="text-muted">Please add some books to your cart!</p>
      </div>
      <router-link to="/books" class="btn btn-primary">
        Explore Books
      </router-link>
    </div>

    <!-- Cart Items -->
    <div v-else>
      <div class="row">
        <!-- Cart Items List -->
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm mb-4">
            <div class="card-header bg-white border-bottom">
              <h5 class="mb-0">Books in Cart ({{ cart.items.length }} items)</h5>
            </div>
            <div class="card-body p-0">
              <div 
                v-for="item in cart.items" 
                :key="item._id"
                class="cart-item border-bottom p-4"
              >
                <div class="row align-items-center">
                  <div class="col-md-8">
                    <div class="d-flex">
                      <div class="flex-grow-1">
                        <h6 class="mb-1 text-dark">{{ item.book.title }}</h6>
                        <p class="text-muted small mb-1">{{ item.book.author }}</p>
                        <span class="badge badge-genre">{{ item.book.category }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-4">
                    <div class="d-flex align-items-center justify-content-end">
                      <!-- Quantity Controls -->
                      <div class="quantity-controls me-3">
                        <button 
                          @click="updateQuantity(item._id, item.quantity - 1)"
                          class="btn btn-outline-secondary btn-sm"
                          :disabled="item.quantity <= 1 || updating[item._id]"
                        >
                          <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">{{ item.quantity }}</span>
                        <button 
                          @click="updateQuantity(item._id, item.quantity + 1)"
                          class="btn btn-outline-secondary btn-sm"
                          :disabled="updating[item._id]"
                        >
                          <i class="fas fa-plus"></i>
                        </button>
                      </div>
                      <!-- Price -->
                      <div class="text-end me-3">
                        <div class="fw-bold text-primary">
                          {{ formatPrice(item.price * item.quantity) }}
                        </div>
                        <small class="text-muted">{{ formatPrice(item.price) }}/item</small>
                      </div>
                      <!-- Remove Button -->
                      <button 
                        @click="removeItem(item._id)"
                        class="btn btn-outline-danger btn-sm"
                        :disabled="removing[item._id]"
                      >
                        <span v-if="removing[item._id]" class="spinner-border spinner-border-sm"></span>
                        <i v-else class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="col-lg-4">
          <div class="card border-0 shadow-sm sticky-top">
            <div class="card-header bg-white border-bottom">
              <h5 class="mb-0">Order Summary</h5>
            </div>
            <div class="card-body">
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>{{ formatPrice(cart.totalAmount) }}</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span class="text-success">Free</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong class="text-primary">{{ formatPrice(cart.totalAmount) }}</strong>
              </div>
              
              <div class="d-grid gap-2">
                <button 
                  @click="simulatePayment"
                  class="btn btn-primary btn-lg"
                  :disabled="processingPayment"
                >
                  <span v-if="processingPayment" class="spinner-border spinner-border-sm me-2"></span>
                  <i v-else class="fas fa-credit-card me-2"></i>
                  {{ processingPayment ? 'Processing...' : 'Checkout (Demo)' }}
                </button>
                <button 
                  @click="clearCart"
                  class="btn btn-outline-danger"
                  :disabled="clearing"
                >
                  <span v-if="clearing" class="spinner-border spinner-border-sm me-2"></span>
                  <i v-else class="fas fa-trash me-2"></i>
                  Clear All
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import cartService from '../services/cartService'

export default {
  name: 'Cart',
  data() {
    return {
      cart: {
        items: [],
        totalAmount: 0
      },
      loading: false,
      error: null,
      updating: {},
      removing: {},
      clearing: false,
      processingPayment: false
    }
  },
  async mounted() {
    await this.loadCart()
  },
  methods: {
    async loadCart() {
      try {
        this.loading = true
        this.error = null
        
        const response = await cartService.getCart()
        this.cart = response.data.data
      } catch (error) {
        this.error = 'Unable to load cart. Please try again.'
        console.error('Error loading cart:', error)
      } finally {
        this.loading = false
      }
    },

    async updateQuantity(itemId, newQuantity) {
      if (newQuantity < 1) return

      try {
        this.updating[itemId] = true
        
        const response = await cartService.updateCartItem(itemId, newQuantity)
        this.cart = response.data.data
        
        this.showAlert('Quantity updated successfully!', 'success')
      } catch (error) {
        console.error('Error updating quantity:', error)
        if (error.response?.status === 400) {
          this.showAlert('Requested quantity exceeds available stock!', 'danger')
        } else {
          this.showAlert('Unable to update quantity. Please try again!', 'danger')
        }
      } finally {
        this.updating[itemId] = false
      }
    },

    async removeItem(itemId) {
      try {
        this.removing[itemId] = true
        
        const response = await cartService.removeFromCart(itemId)
        this.cart = response.data.data
        
        this.showAlert('Book removed from cart!', 'success')
      } catch (error) {
        console.error('Error removing item:', error)
        this.showAlert('Unable to delete book. Please try again!', 'danger')
      } finally {
        this.removing[itemId] = false
      }
    },

    async simulatePayment() {
      try {
        this.processingPayment = true
        
        // Get current user info
        const userData = JSON.parse(localStorage.getItem('user') || '{}')
        const username = userData.username
        
        if (!username) {
          this.showAlert('Please log in to checkout!', 'warning')
          return
        }
        
        // Create completed order object
        const completedOrder = {
          id: Date.now().toString(),
          username: username,
          items: [...this.cart.items],
          totalAmount: this.cart.totalAmount,
          totalQuantity: this.cart.items.reduce((sum, item) => sum + item.quantity, 0),
          status: 'completed',
          orderDate: new Date().toISOString(),
          paymentMethod: 'demo'
        }
        
        // Save to user-specific completed orders
        const userOrdersKey = `completed_orders_${username}`
        const existingOrders = JSON.parse(localStorage.getItem(userOrdersKey) || '[]')
        existingOrders.push(completedOrder)
        localStorage.setItem(userOrdersKey, JSON.stringify(existingOrders))
        
        // Also save to cart history for tracking
        const userCartKey = `cart_history_${username}`
        const cartHistory = JSON.parse(localStorage.getItem(userCartKey) || '[]')
        cartHistory.push({
          action: 'purchase',
          ...completedOrder,
          timestamp: new Date().toISOString()
        })
        localStorage.setItem(userCartKey, JSON.stringify(cartHistory))
        
        // Simulate payment processing delay
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Clear cart after successful payment
        await cartService.clearCart()
        this.cart = { items: [], totalAmount: 0 }
        
        this.showAlert(`Payment successful! Order #${completedOrder.id} has been completed.`, 'success')
        
        // Redirect to profile after a short delay to see stats updated
        setTimeout(() => {
          this.$router.push('/profile')
        }, 2000)
        
      } catch (error) {
        console.error('Error processing payment:', error)
        this.showAlert('Payment failed. Please try again!', 'danger')
      } finally {
        this.processingPayment = false
      }
    },

    async clearCart() {
      if (!confirm('Are you sure you want to remove all books from the cart?')) {
        return
      }

      try {
        this.clearing = true
        
        const response = await cartService.clearCart()
        this.cart = response.data.data
        
        this.showAlert('All books removed from cart!', 'success')
      } catch (error) {
        console.error('Error clearing cart:', error)
        this.showAlert('Unable to clear cart. Please try again!', 'danger')
      } finally {
        this.clearing = false
      }
    },

    formatPrice(price) {
      return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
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
/* Container styling */
.container {
  background-color: #F8FAFC;
  min-height: 100vh;
}

/* Cart item styling */
.cart-item:last-child {
  border-bottom: none !important;
}

.cart-item:hover {
  background-color: #F8FAFC;
}

/* Quantity controls */
.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-display {
  min-width: 2rem;
  text-align: center;
  font-weight: 500;
  color: #1E293B;
}

/* Card styling */
.card {
  border-radius: 12px;
  background: #FFFFFF;
}

.card-header {
  border-radius: 12px 12px 0 0 !important;
  padding: 1rem 1.5rem;
}

/* Badge styling */
.badge-genre {
  background: linear-gradient(135deg, #EFF6FF, #DBEAFE);
  color: #1E40AF;
  border: 1px solid #BFDBFE;
  font-weight: 600;
  font-size: 0.75rem;
  padding: 0.375rem 0.75rem;
  border-radius: 6px;
}

/* Button styling */
.btn-primary {
  background: linear-gradient(135deg, #2563EB, #1E40AF);
  border: none;
  border-radius: 8px;
  font-weight: 500;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #1E40AF, #1E3A8A);
  transform: translateY(-1px);
}

.btn-outline-primary {
  border-color: #2563EB;
  color: #2563EB;
  border-radius: 8px;
}

.btn-outline-primary:hover {
  background-color: #2563EB;
  border-color: #2563EB;
  color: white;
}

.btn-outline-secondary {
  border-color: #E2E8F0;
  color: #64748B;
  border-radius: 6px;
}

.btn-outline-secondary:hover {
  background-color: #F1F5F9;
  border-color: #CBD5E1;
  color: #475569;
}

.btn-outline-danger {
  border-color: #FCA5A5;
  color: #DC2626;
  border-radius: 6px;
}

.btn-outline-danger:hover {
  background-color: #DC2626;
  border-color: #DC2626;
  color: white;
}

/* Text colors */
.text-muted {
  color: #64748B !important;
}

.text-primary {
  color: #2563EB !important;
}

.text-success {
  color: #059669 !important;
}

/* Loading spinner */
.spinner-border {
  color: #2563EB;
}

/* Sticky sidebar */
.sticky-top {
  top: 2rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .quantity-controls {
    gap: 0.25rem;
  }
  
  .cart-item .row > div {
    margin-bottom: 1rem;
  }
  
  .cart-item .row > div:last-child {
    margin-bottom: 0;
  }
}
</style>
