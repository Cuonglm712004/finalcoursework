const mongoose = require('mongoose');
const Book = require('./models/Book');
require('dotenv').config();

// Sample books data
const sampleBooks = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "9780743273565",
    genre: "Fiction",
    price: 15.99,
    publishedDate: new Date("1925-04-10"),
    description: "A classic American novel set in the Jazz Age, exploring themes of wealth, love, idealism, and moral decay in the Roaring Twenties.",
    publisher: "Scribner",
    pages: 180,
    language: "English",
    inStock: true,
    stockQuantity: 25,
    image: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg"
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "9780061120084",
    genre: "Fiction",
    price: 14.99,
    publishedDate: new Date("1960-07-11"),
    description: "A gripping tale of racial injustice and childhood innocence in the American South, told through the eyes of young Scout Finch.",
    publisher: "J.B. Lippincott & Co.",
    pages: 376,
    language: "English",
    inStock: true,
    stockQuantity: 30,
    image: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg"
  },
  {
    title: "1984",
    author: "George Orwell",
    isbn: "9780451524935",
    genre: "Sci-Fi",
    price: 13.99,
    publishedDate: new Date("1949-06-08"),
    description: "A dystopian novel depicting a totalitarian society where Big Brother watches everyone and independent thinking is a crime.",
    publisher: "Secker & Warburg",
    pages: 328,
    language: "English",
    inStock: true,
    stockQuantity: 40,
    image: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg"
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isbn: "9780316769174",
    genre: "Fiction",
    price: 16.99,
    publishedDate: new Date("1951-07-16"),
    description: "The story of Holden Caulfield, a teenager who has been expelled from prep school and wanders around New York City for several days.",
    publisher: "Little, Brown and Company",
    pages: 277,
    language: "English",
    inStock: true,
    stockQuantity: 20,
    image: "https://covers.openlibrary.org/b/isbn/9780316769174-L.jpg"
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isbn: "9780141439518",
    genre: "Romance",
    price: 12.99,
    publishedDate: new Date("1813-01-28"),
    description: "A romantic novel that critiques the British landed gentry at the end of the 18th century through the relationship between Elizabeth Bennet and Mr. Darcy.",
    publisher: "T. Egerton",
    pages: 432,
    language: "English",
    inStock: true,
    stockQuantity: 35,
    image: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg"
  },
  {
    title: "Full-Stack Web Development with Vue.js and Node.js",
    author: "Aneeta Sharma",
    isbn: "9781788831147",
    genre: "Technology",
    price: 45.99,
    publishedDate: new Date("2018-05-30"),
    description: "Build complete web applications with Vue.js frontend and Node.js backend. Learn modern JavaScript development with MongoDB, Express.js, Vue.js, and Node.js (MEVN stack).",
    publisher: "Packt Publishing",
    pages: 504,
    language: "English",
    inStock: true,
    stockQuantity: 15,
    image: "https://covers.openlibrary.org/b/isbn/9781788831147-L.jpg"
  }
];

async function seedBooks() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bookstore', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');

    // Clear existing books (optional)
    const existingCount = await Book.countDocuments();
    console.log(`Found ${existingCount} existing books`);
    
    if (existingCount > 0) {
      await Book.deleteMany({});
      console.log('Cleared existing books');
    }

    // Add sample books
    for (const bookData of sampleBooks) {
      try {
        const existingBook = await Book.findOne({ isbn: bookData.isbn });
        if (!existingBook) {
          const book = new Book(bookData);
          await book.save();
          console.log(`✓ Added: ${bookData.title} by ${bookData.author}`);
        } else {
          console.log(`- Already exists: ${bookData.title}`);
        }
      } catch (error) {
        console.log(`✗ Error adding ${bookData.title}:`, error.message);
      }
    }

    console.log('\n=== Seeding completed ===');
    
    // Display all books
    const allBooks = await Book.find().select('title author price inStock stockQuantity');
    console.log('\nAll books in database:');
    allBooks.forEach(book => {
      console.log(`- ${book.title} by ${book.author} ($${book.price}) - Stock: ${book.stockQuantity}`);
    });

  } catch (error) {
    console.error('Error seeding books:', error);
  } finally {
    mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

// Run the seeder
seedBooks();
