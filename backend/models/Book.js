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
    trim: true,
    validate: {
      validator: function(v) {
        // Basic ISBN validation (10 or 13 digits)
        return /^(?:\d{10}|\d{13})$/.test(v.replace(/-/g, ''));
      },
      message: 'ISBN must be 10 or 13 digits'
    }
  },
  genre: {
    type: String,
    required: [true, 'Genre is required'],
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
    min: [0, 'Price cannot be negative'],
    validate: {
      validator: function(v) {
        return v >= 0;
      },
      message: 'Price must be a positive number'
    }
  },
  publishedDate: {
    type: Date,
    required: [true, 'Published date is required'],
    validate: {
      validator: function(v) {
        return v <= new Date();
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
    min: [1, 'Pages must be at least 1'],
    validate: {
      validator: function(v) {
        return Number.isInteger(v) && v > 0;
      },
      message: 'Pages must be a positive integer'
    }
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
    trim: true,
    validate: {
      validator: function(v) {
        if (!v) return true; // Allow empty/null values
        // Allow base64 images, file paths, and HTTP URLs
        return /^data:image\/(jpg|jpeg|png|gif|webp);base64,/.test(v) || 
               /^\/uploads\/books\/[\w-]+\.(jpg|jpeg|png|gif|webp)$/i.test(v) ||
               /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(v);
      },
      message: 'Invalid image format - must be base64, valid file path, or HTTP URL'
    }
  }
}, {
  timestamps: true, // Automatically add createdAt and updatedAt fields
  versionKey: false
});

// Create indexes for better query performance
bookSchema.index({ title: 1 });
bookSchema.index({ author: 1 });
bookSchema.index({ genre: 1 });
bookSchema.index({ isbn: 1 }, { unique: true });

// Virtual for book URL (if needed)
bookSchema.virtual('url').get(function() {
  return `/books/${this._id}`;
});

// Instance method to check if book is available
bookSchema.methods.isAvailable = function() {
  return this.inStock && this.stockQuantity > 0;
};

// Static method to find books by genre
bookSchema.statics.findByGenre = function(genre) {
  return this.find({ genre: genre });
};

module.exports = mongoose.model('Book', bookSchema);
