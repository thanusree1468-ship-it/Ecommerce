import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Fashion() {
  const navigate = useNavigate()
  const [toast, setToast] = useState("")

  const products = [
    {
      name: "Men's T-Shirt",
      tagline: "Comfortable cotton wear",
      price: 999,
      image:
        "https://muselot.in/cdn/shop/products/muselot_s-plaint-shirtformeninolivegreencolor_2048x.jpg?v=1658089855",
    },
    {
      name: "Women's Dress",
      tagline: "Elegant modern style",
      price: 2499,
      image:
        "https://www.berrylush.com/cdn/shop/files/1_20448d92-1a5d-4894-b3a9-a971ff2f2ef0.png?v=1763724159&width=533",
    },
    {
      name: "Denim Jeans",
      tagline: "Perfect everyday fit",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Sneakers",
      tagline: "Trendy & comfortable",
      price: 3499,
      image:
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Handbag",
      tagline: "Stylish everyday carry",
      price: 2999,
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Sunglasses",
      tagline: "UV protection with style",
      price: 1499,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Wrist Watch",
      tagline: "Classic fashion timepiece",
      price: 4999,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Jacket",
      tagline: "Warm & trendy",
      price: 3999,
      image:
        "https://imagescdn.peterengland.com/img/app/product/3/39627671-12954593.jpg?auto=format&w=390",
    },
  ]

  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    const existing = cart.find((p) => p.name === item.name)

    if (existing) {
      existing.qty += 1
    } else {
      cart.push({ ...item, qty: 1 })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    setToast(`🛒 ${item.name} added to cart`)
    setTimeout(() => setToast(""), 2000)
  }

  const addToWishlist = (item) => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || []
    if (!wishlist.find((p) => p.name === item.name)) {
      wishlist.push(item)
      localStorage.setItem("wishlist", JSON.stringify(wishlist))
      setToast(`❤️ ${item.name} added to wishlist`)
      setTimeout(() => setToast(""), 2000)
    }
  }

  return (
    <>
      <style>
        {`
        body {
          background: url("/src/assets/shopease-bg.png") no-repeat center fixed;
          background-size: cover;
          font-family: Segoe UI, sans-serif;
          color: white;
        }

        .overlay {
          min-height: 100vh;
          background: rgba(5,10,30,0.75);
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          padding: 20px 40px;
        }

        .top-bar button {
          margin-left: 10px;
          padding: 10px 18px;
          border-radius: 10px;
          border: none;
          background: #1e3a8a;
          color: white;
          cursor: pointer;
        }

        .title {
          text-align: center;
          font-size: 42px;
          margin: 20px 0;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 25px;
          padding: 0 40px 40px;
        }

        .card {
          background: rgba(255,255,255,0.18);
          backdrop-filter: blur(12px);
          border-radius: 18px;
          overflow: hidden;
          text-align: center;
          padding-bottom: 18px;
        }

        .card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .price {
          font-size: 18px;
          margin: 6px 0;
        }

        .actions button {
          margin: 6px;
          padding: 8px 14px;
          border-radius: 8px;
          border: none;
          background: #1e40af;
          color: white;
          cursor: pointer;
        }

        .toast {
          position: fixed;
          top: 90px;
          right: 30px;
          background: #1e40af;
          padding: 14px 20px;
          border-radius: 10px;
        }
        `}
      </style>

      <div className="overlay">
        <div className="top-bar">
          <h2>🛍️ ShopEase</h2>
          <div>
            <button onClick={() => navigate("/shop")}>Categories</button>
            <button onClick={() => navigate("/cart")}>🛒Cart</button>
            <button onClick={() => navigate("/wishlist")}>❤️ Wishlist</button>
            <button onClick={() => navigate("/profile")}>Profile</button>
            <button onClick={() => navigate("/")}>Logout</button>
          </div>
        </div>

        <div className="title">👗 Fashion</div>

        <div className="grid">
          {products.map((item, index) => (
            <div className="card" key={index}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.tagline}</p>
              <div className="price">₹{item.price}</div>
              <div className="actions">
                <button onClick={() => addToCart(item)}>🛒 Cart</button>
                <button onClick={() => addToWishlist(item)}>❤️ Wish</button>
              </div>
            </div>
          ))}
        </div>

        {toast && <div className="toast">{toast}</div>}
      </div>
    </>
  )
}

export default Fashion
