import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Cart() {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || []
    setCartItems(stored)
  }, [])

  const updateCart = (items) => {
    setCartItems(items)
    localStorage.setItem("cart", JSON.stringify(items))
  }

  const increaseQty = (index) => {
    const updated = [...cartItems]
    updated[index].qty += 1
    updateCart(updated)
  }

  const decreaseQty = (index) => {
    const updated = [...cartItems]
    if (updated[index].qty > 1) {
      updated[index].qty -= 1
      updateCart(updated)
    }
  }

  const deleteItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index)
    updateCart(updated)
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  const tax = subtotal * 0.1        // 10% tax
  const delivery = subtotal > 0 ? 50 : 0
  const total = subtotal + tax + delivery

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

        .cart-box {
          width: 650px;
          margin: 60px auto;
          background: rgba(255,255,255,0.18);
          backdrop-filter: blur(12px);
          padding: 30px;
          border-radius: 20px;
        }

        .item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 18px 0;
        }

        .qty-controls button {
          margin: 0 6px;
          padding: 4px 10px;
          border-radius: 6px;
          border: none;
          background: #1e40af;
          color: white;
          cursor: pointer;
        }

        .delete {
          cursor: pointer;
          font-size: 20px;
          color: #ff6b6b;
        }

        .summary {
          margin-top: 30px;
          border-top: 1px solid rgba(255,255,255,0.3);
          padding-top: 20px;
        }

        .summary div {
          display: flex;
          justify-content: space-between;
          margin: 8px 0;
        }

        .total {
          font-size: 22px;
          font-weight: bold;
        }
.checkout-btn {
  display: block;          /* makes margin auto work */
  margin: 25px auto 0;     /* centers horizontally */
  padding: 14px 30px;
  font-size: 18px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: white;
  cursor: pointer;
}


        `}
      </style>

      <div className="overlay">
        {/* HEADER */}
        <div className="top-bar">
          <h2>🛒 Your Cart</h2>
          <div>
            <button onClick={() => navigate("/shop")}>Categories</button>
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

        {/* CART BODY */}
        <div className="cart-box">
          {cartItems.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cartItems.map((item, index) => (
                <div className="item" key={index}>
                  <div>
                    <strong>{item.name}</strong>
                    <div>₹{item.price}</div>
                  </div>

                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(index)}>-</button>
                    {item.qty}
                    <button onClick={() => increaseQty(index)}>+</button>
                  </div>

                  <div>₹{item.price * item.qty}</div>

                  <div
                    className="delete"
                    onClick={() => deleteItem(index)}
                  >
                    🗑️
                  </div>
                </div>
              ))}

              {/* SUMMARY */}
              <div className="summary">
                <div>
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div>
                  <span>Tax (10%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div>
                  <span>Delivery</span>
                  <span>₹{delivery}</span>
                </div>
                <div className="total">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <button className="checkout-btn" onClick={() => navigate("/checkout")}>
                  ✅ Proceed to Checkout
                </button>

              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default Cart
