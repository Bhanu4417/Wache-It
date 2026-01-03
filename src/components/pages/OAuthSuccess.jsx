import { useSearchParams } from "react-router-dom"

const OAuthSuccess = () => {
  const [params] = useSearchParams()
  const email = params.get("email")

  return (
    <div style={{ padding: 40, color: "white" }}>
      <h1>Login Successful 🎉</h1>
      <p>Email: {email}</p>
    </div>
  )
}

export default OAuthSuccess
