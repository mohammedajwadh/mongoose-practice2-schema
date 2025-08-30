const mongoose = require("mongoose");

// ----------------- BOOK SCHEMA -----------------
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Book title is required"],
    trim: true,
  },
  author: {
    type: String,
    required: [true, "Author name is required"],
    trim: true,
  },
  isbn: {
    type: String,
    required: [true, "ISBN is required"],
    unique: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["fiction", "non-fiction", "comics", "biography"],
  },
  copies: {
    type: Number,
    required: true,
    min: [1, "There must be at least 1 copy"],
  },
  available: {
    type: Number,
    default: function () {
      return this.copies; // default = total copies initially
    },
    min: [0, "Available copies cannot be negative"],
  },
});

// ----------------- MEMBER SCHEMA -----------------
const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Member name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
  },
  joinDate: {
    type: Date,
    default: Date.now,
  },
  booksIssued: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
    },
  ],
});

// ----------------- EXPORT MODELS -----------------
const Book = mongoose.model("Book", bookSchema);
const Member = mongoose.model("Member", memberSchema);

module.exports = { Book, Member };
