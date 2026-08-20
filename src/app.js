const express = require("express")
const cookieParser = require("cookie-parser")
const accountRouter = require("./routes/account.routes")
const authRouter = require("./routes/auth.routes")

const app = express()

/**
 * -Routes require
 */

app.use(express.json())
app.use(cookieParser())



/**
 * *-use routes
 */
app.use("/api/auth",authRouter)
app.use("/api/accounts", accountRouter)

module.exports = app