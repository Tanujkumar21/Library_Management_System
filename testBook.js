const Book = require('./bookModel');
require('./db');

const newBook = new Book({
    title: "Harry Potter",
    author: "J.K. Rowling",
    publishedYear: 1997,
    availableCopies: 5
});

newBook.save().then(() => {
    console.log(" Book Added Successfully");
}).catch(err => {
    console.log(err);
});
