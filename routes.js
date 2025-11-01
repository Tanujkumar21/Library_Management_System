const express = require('express');
const router = express.Router();
const Book = require('./bookModel');
const User = require('./userModel');

router.post('/addBook', async (req, res) => {
    const book = new Book(req.body);
    await book.save();
    res.send("✅ Book added successfully!");
});

router.get('/books', async (req, res) => {
    const books = await Book.find();
    res.send(books);
});

router.post('/addUser', async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send("✅ User added successfully!");
});

router.get('/users', async (req, res) => {
    const users = await User.find();
    res.send(users);
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email, password });
        if (user) {
            res.send("✅ Login successful!");
        } else {
            res.send("❌ Invalid email or password");
        }
    } catch (error) {
        res.status(500).send("Error during login");
    }
});

router.put("/updateBook/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (updatedBook) {
            res.send("✅ Book updated successfully!");
        } else {
            res.send("❌ Book not found!");
        }
    } catch (error) {
        res.status(500).send("Error updating book");
    }
});

router.delete("/deleteBook/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (deletedBook) {
            res.send("🗑️ Book deleted successfully!");
        } else {
            res.send("❌ Book not found!");
        }
    } catch (error) {
        res.status(500).send("Error deleting book");
    }
});

module.exports = router;
