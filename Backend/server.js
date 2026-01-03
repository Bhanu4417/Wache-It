import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import axios from "axios"
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser"
import bcrypt from "bcrypt"
import mongoose from "mongoose"
import authMiddleware from "./middleware/auth.js"
import User from "./models/User.js"
dotenv.config()
const app = express()
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))

app.use(cookieParser())
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
)
app.use(express.json())
app.get("/auth/google", (req, res) => {
  const url =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      redirect_uri: "http://localhost:5000/auth/google/callback",
      response_type: "code",
      scope: "openid email profile",
    })
  res.redirect(url)
})
app.get("/auth/google/callback", async (req, res) => {
  try {
    const { code } = req.query

    const tokenRes = await axios.post(
      "https://oauth2.googleapis.com/token",
      {
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        code,
        redirect_uri: "http://localhost:5000/auth/google/callback",
        grant_type: "authorization_code",
      }
    )
    const accessToken = tokenRes.data.access_token

    const userRes = await axios.get(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    )
    const googleUser = userRes.data

    let user = await User.findOne({ email: googleUser.email })

    if (!user) {
      user = await User.create({
        email: googleUser.email,
        googleId: googleUser.id,
        avatar: googleUser.picture,
      })
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/",
    })

    if (user.username && user.passwordHash) {
      return res.redirect("http://localhost:5173/dashboard")
    }

    return res.redirect("http://localhost:5173/complete-profile")
  } catch (err) {
    console.error("OAuth ERROR FULL:", err.response?.data || err)
  return res.status(500).json({
    error: err.response?.data || err.message,
  })
  }
})

app.post("/api/auth/complete-signup", authMiddleware, async (req, res) => {
  const { username, password } = req.body

  const hash = await bcrypt.hash(password, 10)
  const user = await User.findById(req.user.userId)

  user.username = username
  user.passwordHash = hash
  await user.save()

  res.json({ success: true })
})


app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })
  if (!user || !user.passwordHash)
    return res.status(401).json({ message: "Invalid credentials" })

  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({ message: "Invalid credentials" })

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  )

res.cookie("token", token, {
  httpOnly: true,
  sameSite: "lax", 
  secure: false,     
})

  res.json({ success: true })
})
app.get("/api/dashboard/me", authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.userId)
  res.json({ username: user.username, avatar: user.avatar })
})
app.get("/api/auth/me", authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.userId)

  if (!user) {
    return res.status(401).json({ error: "USER_NOT_FOUND" })
  }

  res.json({
    email: user.email,
    avatar: user.avatar,
    username: user.username || null,
  })
})

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000")
})
