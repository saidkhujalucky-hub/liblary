require("dotenv").config()

const express = require("express")

const connectDB = require("./config/db")

const BooksRouter = require("./routes/Books")
const userRoutes = require("./routes/userRoutes")

const app = express()

app.use(express.json())

connectDB()

app.use("/", BooksRouter)

app.use("/", userRoutes)

app.listen(8000, () => {
    console.log("Server ishga tushdi!")
})