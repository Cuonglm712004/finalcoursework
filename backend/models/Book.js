const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    trim: true,
    maxlength: [100, 'Author name cannot exceed 100 characters']
  },
  isbn: {
    type: String,
    required: [true, 'ISBN is required'],
    unique: true,
    trim: true
    // Removed validation completely for testing
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    enum: [
      'Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Sci-Fi', 
      'Fantasy', 'Biography', 'History', 'Science', 'Technology',
      'Business', 'Self-Help', 'Children', 'Young Adult', 'Other'
    ]
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
    // Removed custom validation for testing
  },
  publishedDate: {
    type: Date,
    validate: {
      validator: function(v) {
        return !v || v <= new Date();
      },
      message: 'Published date cannot be in the future'
    }
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  publisher: {
    type: String,
    trim: true,
    maxlength: [100, 'Publisher name cannot exceed 100 characters']
  },
  pages: {
    type: Number,
    min: [0, 'Pages cannot be negative']
    // Removed validation for testing
  },
  language: {
    type: String,
    default: 'English',
    trim: true
  },
  inStock: {
    type: Boolean,
    default: true
  },
  stockQuantity: {
    type: Number,
    default: 0,
    min: [0, 'Stock quantity cannot be negative']
  },
  image: {
    type: String,
    trim: true
    // Removed strict validation to allow any image path/URL
  }
}, {
  timestamps: true, // Automatically add createdAt and updatedAt fields
  versionKey: false
});

// Create indexes for better query performance
bookSchema.index({ title: 1 });
bookSchema.index({ author: 1 });
bookSchema.index({ category: 1 });
bookSchema.index({ isbn: 1 }, { unique: true });

// Virtual for book URL (if needed)
bookSchema.virtual('url').get(function() {
  return `/books/${this._id}`;
});

// Instance method to check if book is available
bookSchema.methods.isAvailable = function() {
  return this.inStock && this.stockQuantity > 0;
};

// Static method to find books by category
bookSchema.statics.findByCategory = function(category) {
  return this.find({ category: category });
};

module.exports = mongoose.model('Book', bookSchema);
