const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.APP_PASSWORD
    }
})

module.exports = transporter