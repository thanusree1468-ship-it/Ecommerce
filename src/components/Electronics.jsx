import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Electronics() {
  const navigate = useNavigate()
  const [message, setMessage] = useState("")

  const products = [
    {
      name: "Smartphone",
      tagline: "Fast performance, stunning display",
      price: 19999,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Laptop",
      tagline: "Power meets portability",
      price: 59999,
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Smart Watch",
      tagline: "Track fitness, stay connected",
      price: 4999,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Headphones",
      tagline: "Immersive sound experience",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Bluetooth Speaker",
      tagline: "Loud, clear, wireless",
      price: 3499,
      image:
        "https://cdn.mos.cms.futurecdn.net/ptVtJMNrfmmTgQfNmVi7ye.jpg",
    },
    {
      name: "Tablet",
      tagline: "Work and play anywhere",
      price: 24999,
      image:
        "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Gaming Console",
      tagline: "Next-gen gaming power",
      price: 45999,
      image:
        "https://cdn.thewirecutter.com/wp-content/media/2023/05/gamingconsoles-2048px-00702.jpg?auto=webp&quality=75&width=1024",
    },
    {
      name: "Wireless Mouse",
      tagline: "Smooth & precise control",
      price: 999,
      image:
        "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=800&q=80",
    },
  ]

  const addToCart = (product) => {
  const existing = JSON.parse(localStorage.getItem("cart")) || []

  existing.push({
    name: product.name,
    price: product.price,
    qty: 1,
  })

  localStorage.setItem("cart", JSON.stringify(existing))

  setMessage(`🛒 ${product.name} added to cart`)
  setTimeout(() => setMessage(""), 2000)
}


const addToWish = (product) => {
  const existing = JSON.parse(localStorage.getItem("wishlist")) || []

  const alreadyExists = existing.find(
    (item) => item.name === product.name
  )

  if (!alreadyExists) {
    existing.push({
      name: product.name,
      price: product.price,
      image: product.image,
    })

    localStorage.setItem("wishlist", JSON.stringify(existing))

    setMessage(`❤️ ${product.name} added to wishlist`)
  } else {
    setMessage(`❤️ ${product.name} already in wishlist`)
  }

  setTimeout(() => setMessage(""), 2000)
}



  return (
    <>
      <style>
        {`
        body {
          background: url("/src/assets/shopease-bg.png") no-repeat center center fixed;
          background-size: cover;
          color: white;
          font-family: Segoe UI, sans-serif;
        }

        .overlay {
          min-height: 100vh;
          background: rgba(5, 10, 30, 0.75);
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
          padding: 0 40px;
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
          height: 180px;
          object-fit: cover;
        }

        .price {
          font-size: 18px;
          font-weight: bold;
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
          <h2>🛒 ShopEase</h2>
          <div>
  <button onClick={() => navigate("/shop")}>Categories</button>
  <button onClick={() => navigate("/cart")}>🛒 Cart</button>
  <button onClick={() => navigate("/wishlist")}>❤️ Wishlist</button>
  <button onClick={() => navigate("/profile")}>Profile</button>
  <button onClick={() => navigate("/")}>Logout</button>
</div>

        </div>

        <div className="title">📱 Electronics</div>

        <div className="grid">
          {products.map((item, index) => (
            <div className="card" key={index}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.tagline}</p>
              <div className="price">₹{item.price}</div>
              <div className="actions">
                <button onClick={() => addToCart(item)}>🛒 Cart</button>
                <button onClick={() => addToWish(item)}>❤️ Wish</button>
              </div>
            </div>
          ))}
        </div>

        {message && <div className="toast">{message}</div>}
      </div>
    </>
  )
}

export default Electronics
