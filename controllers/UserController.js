const transporter = require("../config/mail")
const generateToken = require("../generateToken")

const otpStore = {}

exports.sendOTP = async (req, res) => {
    try {
        const { email } = req.body

        if (!email) {
            return res.status(400).json({
                message: "Email required"
            })
        }

        const otp = Math.floor(
            100000 + Math.random() * 900000
        )

        otpStore[email] = otp

        await transporter.sendMail({
            from: process.env.MAIL_USER,
            to: email,
            subject: "OTP Code",
            text: `Your OTP is ${otp}`
        })

        res.status(200).json({
            message: "OTP sent successfully"
        })

    } catch (error) {
        console.log(error)

        res.status(500).json({
            message: error.message
        })
    }
}

exports.verifyOTP = (req, res) => {
    const { email, otp } = req.body

    if (!email || !otp) {
        return res.status(400).json({
            message: "Email va OTP required"
        })
    }

    if (String(otpStore[email]) !== String(otp)) {
        return res.status(400).json({
            message: "Invalid OTP"
        })
    }

    delete otpStore[email]

    const token = generateToken({
        email: email
    })

    res.status(200).json({
        message: "Login successful",
        token: token
    })
}