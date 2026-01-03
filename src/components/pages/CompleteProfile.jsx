import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"

const CompleteProfile = () => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  useEffect(() => {
    fetch("http://localhost:5000/api/auth/me", {
      credentials: "include",
    })
      .then(res => {
        if (res.status === 401) {
          navigate("/login")
          return null
        }
        return res.json()
      })
      .then(data => {
        if (!data) return

        // ✅ if user already completed signup → dashboard
        if (data.username) {
          navigate("/dashboard")
          return
        }

        setUser(data)
      })
      .catch(() => navigate("/login"))
  }, [navigate])

  const onSubmit = async (data) => {
    const res = await fetch(
      "http://localhost:5000/api/auth/complete-signup",
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    )

    if (res.ok) {
      navigate("/dashboard")
    }
  }

  if (!user) return <p className="text-white">Loading...</p>

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-[380px] rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] p-8 text-white">
        <h1 className="text-3xl font-semibold text-center">
          Complete Signup
        </h1>

        <p className="text-sm text-white/60 text-center mt-1">
          One last step to get started
        </p>

        <div className="flex flex-col items-center mt-6">
          <img
            src={user.avatar}
            alt="profile"
            className="w-20 h-20 rounded-full border border-white/20"
          />
          <p className="mt-3 text-sm text-white/80">
            {user.email}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <input
              placeholder="Choose a username"
              {...register("username", {
                required: "Username required",
                minLength: { value: 3, message: "Min 3 characters" },
              })}
              className="w-full h-11 rounded-md bg-white/[0.08] border border-white/10 px-4 text-sm"
            />
            {errors.username && (
              <p className="text-xs text-red-400 mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Create a password"
              {...register("password", {
                required: "Password required",
                minLength: { value: 6, message: "Min 6 characters" },
              })}
              className="w-full h-11 rounded-md bg-white/[0.08] border border-white/10 px-4 text-sm"
            />
            {errors.password && (
              <p className="text-xs text-red-400 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 mt-2 rounded-md bg-white text-black font-medium"
          >
            {isSubmitting ? "Saving..." : "Finish Signup"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CompleteProfile
