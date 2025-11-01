const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    publishedYear: Number,
    availableCopies: Number
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
