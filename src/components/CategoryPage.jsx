import { useParams, useNavigate } from "react-router-dom"

function CategoryPage() {
  const { name } = useParams()
  const navigate = useNavigate()

  const formattedName = name.replaceAll("-", " ")

  // Demo products for Electronics
  const electronicsProducts = [
    { name: "Smartphone", price: "₹19,999", emoji: "📱" },
    { name: "Laptop", price: "₹59,999", emoji: "💻" },
    { name: "Smart Watch", price: "₹4,999", emoji: "⌚" },
    { name: "Headphones", price: "₹2,499", emoji: "🎧" },
    { name: "Bluetooth Speaker", price: "₹3,499", emoji: "🔊" },
    { name: "Tablet", price: "₹24,999", emoji: "📱" },
  ]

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

        .page-overlay {
          min-height: 100vh;
          width: 100%;
          background: rgba(5, 10, 30, 0.75);
        }

        /* HEADER */
        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 40px;
        }

        .top-bar h1 {
          font-size: 30px;
        }

        .top-actions button {
          margin-left: 12px;
          padding: 10px 20px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-size: 15px;
          background: rgba(30, 58, 138, 0.9);
          color: white;
          transition: 0.3s;
        }

        .top-actions button:hover {
          transform: scale(1.05);
        }

        /* CONTENT */
        .category-title {
          text-align: center;
          font-size: 42px;
          margin: 20px 0 30px;
          text-transform: capitalize;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 25px;
          padding: 0 50px 50px;
        }

        .product-card {
          background: rgba(255, 255, 255, 0.18);
          border: 1px solid rgba(255,255,255,0.3);
          backdrop-filter: blur(10px);
          border-radius: 18px;
          padding: 25px;
          text-align: center;
          box-shadow: 0 8px 30px rgba(0,0,0,0.35);
          transition: 0.3s;
        }

        .product-card:hover {
          transform: translateY(-6px) scale(1.03);
          background: rgba(255,255,255,0.25);
        }

        .product-emoji {
          font-size: 50px;
          margin-bottom: 10px;
        }

        .product-name {
          font-size: 20px;
          margin-bottom: 8px;
        }

        .product-price {
          font-size: 18px;
          color: #c7d2fe;
          margin-bottom: 12px;
        }

        .product-card button {
          padding: 8px 18px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          background: rgba(30, 58, 138, 0.9);
          color: white;
          font-size: 14px;
        }
        `}
      </style>

      <div className="page-overlay">
        {/* TOP BAR */}
        <div className="top-bar">
          <h1>🛒 ShopEase</h1>
          <div className="top-actions">
            <button onClick={() => navigate("/shop")}>Categories</button>
            <button onClick={() => navigate("/profile")}>Profile</button>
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

        {/* TITLE */}
        <div className="category-title">🛍️ {formattedName}</div>

        {/* PRODUCTS */}
        <div className="products-grid">
          {electronicsProducts.map((p, index) => (
            <div key={index} className="product-card">
              <div className="product-emoji">{p.emoji}</div>
              <div className="product-name">{p.name}</div>
              <div className="product-price">{p.price}</div>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default CategoryPage
