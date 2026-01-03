import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const Dashboard = () => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard/me", {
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
        if (data) setUser(data)
      })
      .catch(() => navigate("/login"))
  }, [navigate])

  if (!user) return <p className="text-white">Loading...</p>

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <img
          src={user.avatar}
          className="w-24 h-24 rounded-full border border-white/20"
          alt="avatar"
        />
        <h1 className="text-2xl font-semibold">
          Welcome, {user.username}
        </h1>
      </div>
    </div>
  )
}

export default Dashboard
