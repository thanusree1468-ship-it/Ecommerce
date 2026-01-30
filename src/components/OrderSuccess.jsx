import { useNavigate } from "react-router-dom"

function OrderSuccess() {
  const navigate = useNavigate()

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
          background: rgba(255,255,255,0.18);
          backdrop-filter: blur(14px);
          padding: 40px;
          border-radius: 20px;
          text-align: center;
          width: 420px;
        }

        h1 {
          font-size: 32px;
          margin-bottom: 15px;
        }

        p {
          font-size: 18px;
          opacity: 0.9;
        }

        .btn {
          margin-top: 25px;
          padding: 14px 30px;
          font-size: 18px;
          border-radius: 12px;
          border: none;
          background: #2563eb;
          color: white;
          cursor: pointer;
        }
        `}
      </style>

      <div className="overlay">
        <div className="card">
          <h1>🎉 Order Placed Successfully!</h1>
          <p>Thank you for shopping with ShopEase 💙</p>

          <button className="btn" onClick={() => navigate("/shop")}>
            🛒 Continue Shopping
          </button>
        </div>
      </div>
    </>
  )
}

export default OrderSuccess
