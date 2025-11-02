import express from 'express'
import { client } from './dbConfig.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import loginRoute from './routes/authRoutes/login.js'
import registerRoute from './routes/authRoutes/resgistration.js'
import otpVerificationRoute from './routes/authRoutes/otpVerification.js'
import logoutRoute from './routes/authRoutes/logout.js'
import protectedRoute from './routes/authRoutes/protectedRoute.js'

client.connect()
console.log("connected successfully with mongodb")

const app = express()

app.use(cors({
    origin: ['http://localhost:5173'],
    credentials: true
  }
))

const port = 3002

app.use(express.json());
app.use(cookieParser())

app.use("/user", loginRoute)
app.use("/user", registerRoute)
app.use("/user", otpVerificationRoute)
app.use("/user", logoutRoute)
app.use("/user", protectedRoute)

app.get("/", (req, res) => {
    res.send("hello world")
})

app.listen(port, () => {
    console.log(`app is listening on Port ${port}`)
})