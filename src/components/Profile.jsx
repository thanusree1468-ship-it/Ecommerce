import { useNavigate } from "react-router-dom"

function Profile() {
  const navigate = useNavigate()

  const email = localStorage.getItem("userEmail") || "guest@example.com"
  const name = email.split("@")[0]
  const userId = "SHOP" + Math.floor(100000 + Math.random() * 900000)

  const loginDate = new Date().toLocaleDateString()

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
          color: white;
        }

        .profile-overlay {
          min-height: 100vh;
          width: 100%;
          background: rgba(5, 10, 30, 0.75);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-card {
          background: rgba(255, 255, 255, 0.18);
          border: 1px solid rgba(255,255,255,0.3);
          backdrop-filter: blur(12px);
          border-radius: 22px;
          padding: 40px;
          width: 480px;
          text-align: center;
          box-shadow: 0 8px 40px rgba(0,0,0,0.4);
        }

        .profile-avatar {
          font-size: 70px;
          margin-bottom: 10px;
        }

        .profile-name {
          font-size: 32px;
          font-weight: bold;
          margin-bottom: 5px;
          text-transform: capitalize;
        }

        .profile-email {
          font-size: 18px;
          color: #e0e7ff;
          margin-bottom: 25px;
        }

        .profile-info {
          text-align: left;
          margin-bottom: 25px;
        }

        .profile-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.2);
          font-size: 16px;
        }

        .profile-row span {
          color: #c7d2fe;
        }

        .profile-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
        }

        .profile-buttons button {
          padding: 12px 22px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          font-size: 16px;
          background: rgba(30, 58, 138, 0.9);
          color: white;
          transition: 0.3s;
        }

        .profile-buttons button:hover {
          transform: scale(1.05);
        }
        `}
      </style>

      <div className="profile-overlay">
        <div className="profile-card">
          <div className="profile-avatar">👤</div>
          <div className="profile-name">{name}</div>
          <div className="profile-email">{email}</div>

          <div className="profile-info">
            <div className="profile-row">
              <div>User ID</div>
              <span>{userId}</span>
            </div>

            <div className="profile-row">
              <div>Username</div>
              <span>{name}</span>
            </div>

            <div className="profile-row">
              <div>Email</div>
              <span>{email}</span>
            </div>

            <div className="profile-row">
              <div>Account Status</div>
              <span>Active</span>
            </div>

            <div className="profile-row">
              <div>Role</div>
              <span>Customer</span>
            </div>

            <div className="profile-row">
              <div>Last Login</div>
              <span>{loginDate}</span>
            </div>
          </div>

          <div className="profile-buttons">
            <button onClick={() => navigate("/shop")}>Back to Shop</button>
            <button
              onClick={() => {
                localStorage.removeItem("isLoggedIn")
                localStorage.removeItem("userEmail")
                navigate("/")
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Profile
