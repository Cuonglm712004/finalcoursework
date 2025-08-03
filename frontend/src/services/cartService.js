import api from './api'

const cartService = {
  // Get user's cart
  getCart() {
    return api.get('/cart')
  },

  // Add item to cart
  addToCart(bookId, quantity = 1) {
    return api.post('/cart', { bookId, quantity })
  },

  // Update cart item quantity
  updateCartItem(itemId, quantity) {
    return api.put(`/cart/${itemId}`, { quantity })
  },

  // Remove item from cart
  removeFromCart(itemId) {
    return api.delete(`/cart/${itemId}`)
  },

  // Clear cart
  clearCart() {
    return api.delete('/cart')
  }
}

export default cartService
