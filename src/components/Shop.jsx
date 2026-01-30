import { useNavigate } from "react-router-dom"

function Shop() {
  const navigate = useNavigate()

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

        .shop-overlay {
          min-height: 100vh;
          width: 100%;
          background: rgba(5, 10, 30, 0.75);
        }

        .shop-page {
          padding: 30px 40px;
        }

        /* HEADER */
        .shop-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 35px;
        }

        .shop-header h1 {
          font-size: 36px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .shop-actions button {
          margin-left: 12px;
          padding: 12px 22px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          font-size: 16px;
          background: rgba(30, 58, 138, 0.9);
          color: white;
          transition: 0.3s;
        }

        .shop-actions button:hover {
          transform: scale(1.05);
        }

        /* CONTENT */
        .content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          min-height: 70vh;
        }

        .categories-title {
          font-size: 24px;
          margin-bottom: 20px;
          color: #c7d2fe;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px 25px;
        }

        .category-card {
          width: 260px;
          background: rgba(255, 255, 255, 0.18);
          border: 1px solid rgba(255,255,255,0.3);
          backdrop-filter: blur(10px);
          border-radius: 18px;
          padding: 22px 26px;
          font-size: 20px;
          cursor: pointer;
          transition: 0.3s;
          box-shadow: 0 8px 30px rgba(0,0,0,0.35);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .category-card:hover {
          transform: translateY(-4px) scale(1.04);
          background: rgba(255, 255, 255, 0.25);
        }

        /* WELCOME */
        .welcome-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px;
        }

        .welcome-title {
          font-size: 52px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .welcome-text {
          font-size: 20px;
          max-width: 600px;
          line-height: 1.7;
          color: #e0e7ff;
        }
        `}
      </style>

      <div className="shop-overlay">
        <div className="shop-page">
          {/* HEADER */}
          <div className="shop-header">
            <h1>🛒 ShopEase Dashboard</h1>
            <div className="shop-actions">
              <button onClick={() => navigate("/cart")}>🛒 Cart</button>
              <button onClick={() => navigate("/wishlist")}>❤️ Wishlist</button>
              <button onClick={() => navigate("/profile")}>Profile</button>
              <button
                onClick={() => {
                  localStorage.clear()
                  navigate("/")
                }}
              >
                Logout
              </button>
            </div>
          </div>

          {/* CONTENT */}
          <div className="content">
            {/* LEFT */}
            <div>
              <div className="categories-title">Browse Categories</div>

              <div className="categories-grid">
                <div
                  className="category-card"
                  onClick={() => navigate("/electronics")}
                >
                  📱 Electronics
                </div>

                <div
                  className="category-card"
                  onClick={() => navigate("/fashion")}
                >
                  👕 Fashion
                </div>

                <div className="category-card">💍 Jewellery</div>
                <div className="category-card">👟 Footwear</div>
                <div className="category-card">⌚ Accessories</div>
                <div className="category-card">🏠 Home Appliances</div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="welcome-box">
              <div className="welcome-title">🛍️ Welcome to ShopEase</div>
              <div className="welcome-text">
                Explore popular categories like electronics, fashion, beauty,
                furniture and more. Choose any category to start browsing
                products.
                <br /><br />
                This dashboard keeps the same premium theme and glass UI style as
                the home and login pages for a consistent experience.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Shop
