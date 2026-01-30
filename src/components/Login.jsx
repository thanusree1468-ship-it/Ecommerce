import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()

const handleLogin = () => {
  if (email === "" || password === "") {
    setError("Please fill all the fields")
  } else {
    setError("")
    localStorage.setItem("isLoggedIn", "true")
    localStorage.setItem("userEmail", email)
    navigate("/shop")
  }
}



  return (
    <>
      <style>
        {`
        body {
          background: url("/src/assets/shopease-bg.png") no-repeat center center fixed;
          background-size: cover;
        }

        .login-page {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          background: rgba(255, 255, 255, 0.18);
          border: 1px solid rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(10px);
          padding: 40px;
          width: 360px;
          border-radius: 18px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
          text-align: center;
          color: white;
        }

        .login-card input {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border-radius: 8px;
          border: none;
          outline: none;
          font-size: 16px;
        }

        .login-card button {
          width: 100%;
          padding: 12px;
          background: #1e3a8a;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 18px;
          cursor: pointer;
        }
        `}
      </style>

      <div className="login-page">
        <div className="login-card">
          <h2>🛒 ShopEase</h2>
          <p>Login to continue</p>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p style={{ color: "#ffb4b4" }}>{error}</p>}

          <button onClick={handleLogin}>Login</button>
        </div>
      </div>
    </>
  )
}

export default Login
