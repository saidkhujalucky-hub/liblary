const express = require("express")

const {
    validateBook,
    bookValidationSchema
} = require("../models/BookValidator")

const { authMiddleware } = require("../authMiddleware")

const router = express.Router()

// Hamma ko'ra oladi
router.get("/books", (req, res) => {
    res.send("Hamma kitoblar")
})

// Faqat login qilgan user
router.post(
    "/books",
    authMiddleware,
    validateBook,
    (req, res) => {
        res.send("Kitob yaratildi")
    }
)

// Faqat login qilgan user
router.put(
    "/books/:id",
    authMiddleware,
    (req, res, next) => {
        try {
            req.body = bookValidationSchema
                .partial()
                .parse(req.body)

            next()

        } catch (error) {
            return res.status(400).json({
                message: "Validation xatosi",
                errors: error.errors
            })
        }
    },
    (req, res) => {
        res.send("Kitob tahrirlandi")
    }
)

// Faqat login qilgan user
router.delete(
    "/books/:id",
    authMiddleware,
    (req, res) => {
        res.send("Kitob o'chirildi")
    }
)

module.exports = router