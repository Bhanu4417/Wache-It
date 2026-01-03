import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },

  googleId: {
    type: String,
    required: true,
  },

  avatar: {
    type: String,
  },

  username: {
    type: String,
    unique: true,
     sparse: true,
  },

  passwordHash: {
    type: String,
  },
})

export default mongoose.model("User", userSchema)
