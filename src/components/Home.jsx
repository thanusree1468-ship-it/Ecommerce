import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate()

  const handleExplore = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")

    if (!isLoggedIn) {
      alert("Please login first")
      navigate("/login")
    } else {
      navigate("/shop")
    }
  }

  return (
    <>
      <style>
        {`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        body {
          background: url("/src/assets/shopease-bg.png") no-repeat center center fixed;
          background-size: cover;
        }

        .home-page {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .home-card {
          background: rgba(255,255,255,0.18);
          border: 1px solid rgba(255,255,255,0.3);
          backdrop-filter: blur(12px);
          padding: 60px;
          border-radius: 22px;
          text-align: center;
          color: white;
          box-shadow: 0 8px 40px rgba(0,0,0,0.4);
        }

        .home-title {
          font-size: 48px;
          margin-bottom: 10px;
        }

        .home-subtitle {
          font-size: 20px;
          margin-bottom: 30px;
          color: #eee;
        }

        .home-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
        }

        .btn-primary, .btn-secondary {
          padding: 14px 34px;
          font-size: 18px;
          border-radius: 10px;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn-primary {
          border: none;
          background: linear-gradient(135deg, #1e3a8a, #0f172a);
          color: white;
        }

        .btn-secondary {
          border: 1px solid white;
          background: transparent;
          color: white;
        }
        `}
      </style>

      <div className="home-page">
        <div className="home-card">
          <h1 className="home-title">🛒 ShopEase</h1>
          <p className="home-subtitle">
            Your one-stop destination for smart shopping
          </p>

          <div className="home-buttons">
            <button className="btn-primary" onClick={() => navigate("/login")}>
              Login
            </button>

            <button className="btn-secondary" onClick={handleExplore}>
              Explore Shop
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
