const express = require("express")

const router = express.Router()

const userController = require("../controllers/UserController")
const { authMiddleware } = require("../authMiddleware")

router.post("/send-otp", userController.sendOTP)

router.post("/verify-otp", userController.verifyOTP)

router.get("/me", authMiddleware, (req, res) => {
    res.json({
        message: "Siz tizimga kirgansiz",
        user: req.user
    })
})

module.exports = router