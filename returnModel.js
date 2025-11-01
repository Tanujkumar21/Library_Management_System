const mongoose = require("mongoose");

const returnSchema = new mongoose.Schema({
  bookid: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  duedate: { type: Date },
  fine: Number
});

module.exports = mongoose.model("Return", returnSchema);
