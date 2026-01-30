import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Wishlist() {
    const navigate = useNavigate()
    const [items, setItems] = useState([])
    const [message, setMessage] = useState("")

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("wishlist")) || []
        setItems(data)
    }, [])

    const removeFromWishlist = (index) => {
        const removed = items[index]
        const updated = items.filter((_, i) => i !== index)
        localStorage.setItem("wishlist", JSON.stringify(updated))
        setItems(updated)
        setMessage(`🗑️ ${removed.name} removed from wishlist`)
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
          font-size: 40px;
          margin: 25px 0;
        }

        /* SAME GRID AS ELECTRONICS */
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 25px;
          padding: 0 40px 40px;
        }

        /* SAME CARD STYLE */
        .card {
          background: rgba(255,255,255,0.18);
          backdrop-filter: blur(12px);
          border-radius: 18px;
          overflow: hidden;
          text-align: center;
          position: relative;
          padding-bottom: 18px;
        }

        .card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .card h3 {
          margin: 12px 0 6px;
          font-size: 20px;
        }

        .price {
          font-size: 18px;
          margin-bottom: 12px;
        }

        .remove {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(0,0,0,0.6);
          padding: 6px 8px;
          border-radius: 50%;
          cursor: pointer;
        }

        .empty {
          text-align: center;
          font-size: 22px;
          opacity: 0.8;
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
                    <h2>❤️ Wishlist</h2>
                    <div>
                        <button onClick={() => navigate("/shop")}>Categories</button>
                        <button onClick={() => navigate("/cart")}>🛒 Cart</button>
                        <button onClick={() => navigate("/wishlist")}>❤️ Wishlist</button>
                        <button onClick={() => navigate("/profile")}>Profile</button>
                        <button onClick={() => navigate("/")}>Logout</button>
                    </div>
                </div>

                <div className="title">Your Wishlist</div>

                {items.length === 0 ? (
                    <div className="empty">Your wishlist is empty ❤️</div>
                ) : (
                    <div className="grid">
                        {items.map((item, index) => (
                            <div className="card" key={index}>
                                <img src={item.image} alt={item.name} />
                                <div
                                    className="remove"
                                    onClick={() => removeFromWishlist(index)}
                                >
                                    🗑️
                                </div>
                                <h3>{item.name}</h3>
                                <div className="price">₹{item.price}</div>
                            </div>
                        ))}
                    </div>
                )}

                {message && <div className="toast">{message}</div>}
            </div>
        </>
    )
}

export default Wishlist
