const dns = require("dns")

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
])

const mongoose = require("mongoose")

async function connectDB() {
    try {
        await mongoose.connect(
            process.env.DATABASE_NAME
        )

        console.log("Baza muvaffaqiyatli ulandi")

    } catch (error) {
        console.log(
            "Baza ulanmagan: " + error.message
        )

        process.exit(1)
    }
}

module.exports = connectDB