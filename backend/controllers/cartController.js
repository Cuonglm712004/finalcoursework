const Cart = require('../models/Cart');
const Book = require('../models/Book');

// Helper functions
const errorResponse = (res, status, message) => 
  res.status(status).json({ success: false, message });

const successResponse = (res, data, message) => 
  res.json({ success: true, data, message });

// Get user's cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.book');
    const data = cart || { items: [], totalAmount: 0 };
    return successResponse(res, data);
  } catch (error) {
    console.error('Get cart error:', error);
    return errorResponse(res, 500, 'Server error');
  }
};

// Add item to cart
const addToCart = async (req, res) => {
  try {
    const { bookId, quantity = 1 } = req.body;

    const book = await Book.findById(bookId);
    if (!book) return errorResponse(res, 404, 'Book not found');
    if (!book.inStock || book.stockQuantity < quantity) {
      return errorResponse(res, 400, 'Insufficient stock');
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: [{ book: bookId, quantity, price: book.price }]
      });
    } else {
      const existingItemIndex = cart.items.findIndex(item => item.book.toString() === bookId);
      
      if (existingItemIndex > -1) {
        cart.items[existingItemIndex].quantity += quantity;
      } else {
        cart.items.push({ book: bookId, quantity, price: book.price });
      }
    }

    await cart.save();
    await cart.populate('items.book');
    
    return successResponse(res, cart, 'Item added to cart successfully');
  } catch (error) {
    console.error('Add to cart error:', error);
    return errorResponse(res, 500, 'Server error');
  }
};

// Update cart item quantity
const updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) return errorResponse(res, 400, 'Quantity must be at least 1');

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return errorResponse(res, 404, 'Cart not found');

    const item = cart.items.id(itemId);
    if (!item) return errorResponse(res, 404, 'Item not found in cart');

    const book = await Book.findById(item.book);
    if (!book.inStock || book.stockQuantity < quantity) {
      return errorResponse(res, 400, 'Insufficient stock');
    }

    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.book');

    return successResponse(res, cart, 'Cart updated successfully');
  } catch (error) {
    console.error('Update cart error:', error);
    return errorResponse(res, 500, 'Server error');
  }
};

// Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return errorResponse(res, 404, 'Cart not found');

    cart.items.pull(itemId);
    await cart.save();
    await cart.populate('items.book');

    return successResponse(res, cart, 'Item removed from cart');
  } catch (error) {
    console.error('Remove from cart error:', error);
    return errorResponse(res, 500, 'Server error');
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });
    
    if (!cart) {
      return successResponse(res, { items: [], totalAmount: 0 }, 'Cart is already empty');
    }

    cart.items = [];
    await cart.save();

    return successResponse(res, cart, 'Cart cleared successfully');
  } catch (error) {
    console.error('Clear cart error:', error);
    return errorResponse(res, 500, 'Server error');
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
