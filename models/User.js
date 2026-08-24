const mongoose = require("mongoose")

const BooksSchema = new mongoose.Schema({
    nomi: { type: String, required: true },
    janr: { type: String, required: true },
    muallif: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    sahifasi: { type: Number, required: true },
    sotuvdaBor: { type: Boolean, default: true }
})

module.exports = mongoose.model("Book", BooksSchema)