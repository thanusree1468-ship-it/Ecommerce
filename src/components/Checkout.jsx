import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Checkout() {
  const navigate = useNavigate()
  const [payment, setPayment] = useState("")
  const [error, setError] = useState("")

  const placeOrder = () => {
    if (!payment) {
      setError("⚠️ Please select a payment method")
      return
    }
    navigate("/order-success")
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
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .card {
          width: 520px;
          background: rgba(255,255,255,0.18);
          backdrop-filter: blur(16px);
          padding: 30px;
          border-radius: 20px;
        }

        h2 {
          text-align: center;
          margin-bottom: 20px;
        }

        .section {
          margin-bottom: 20px;
        }

        .section h3 {
          margin-bottom: 10px;
          font-size: 18px;
          opacity: 0.9;
        }

        .option {
          display: flex;
          align-items: center;
          padding: 10px;
          border-radius: 12px;
          margin-bottom: 10px;
          background: rgba(255,255,255,0.12);
          cursor: pointer;
        }

        .option input {
          margin-right: 12px;
          transform: scale(1.2);
        }

        .icons span {
          margin-right: 10px;
          font-size: 20px;
        }

        .error {
          color: #f87171;
          margin-top: 10px;
          text-align: center;
        }

        .btn {
          display: block;
          margin: 25px auto 0;
          padding: 14px 36px;
          font-size: 18px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg,#22c55e,#16a34a);
          color: white;
          cursor: pointer;
        }
        `}
      </style>

      <div className="overlay">
        <div className="card">
          <h2>💳 Select a Payment Method</h2>

          {/* UPI */}
          <div className="section">
            <h3>UPI</h3>
            <label className="option">
              <input type="radio" name="payment" onChange={() => setPayment("UPI")} />
              <div className="icons">
                <span>📱</span> Google Pay / PhonePe / Paytm
              </div>
            </label>
          </div>

          {/* Cards */}
          <div className="section">
            <h3>Credit / Debit Card</h3>
            <label className="option">
              <input type="radio" name="payment" onChange={() => setPayment("Card")} />
              <div className="icons">
                <span>💳</span> Visa / MasterCard / RuPay
              </div>
            </label>
          </div>

          {/* Net Banking */}
          <div className="section">
            <h3>Net Banking</h3>
            <label className="option">
              <input type="radio" name="payment" onChange={() => setPayment("NetBanking")} />
              <div className="icons">
                <span>🏦</span> SBI, HDFC, ICICI & more
              </div>
            </label>
          </div>

          {/* Wallets */}
          <div className="section">
            <h3>Wallets</h3>
            <label className="option">
              <input type="radio" name="payment" onChange={() => setPayment("Wallet")} />
              <div className="icons">
                <span>👛</span> ShopEase Pay / Paytm Wallet
              </div>
            </label>
          </div>

          {/* COD */}
          <div className="section">
            <h3>Cash on Delivery</h3>
            <label className="option">
              <input type="radio" name="payment" onChange={() => setPayment("COD")} />
              <div className="icons">
                <span>🚚</span> Pay on delivery
              </div>
            </label>
          </div>

          {error && <div className="error">{error}</div>}

          <button className="btn" onClick={placeOrder}>
            🛍️ Place Order
          </button>
        </div>
      </div>
    </>
  )
}

export default Checkout
