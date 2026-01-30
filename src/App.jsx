import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./components/Home"
import Login from "./components/Login"
import Shop from "./components/Shop"
import Profile from "./components/Profile"
import Cart from "./components/Cart"
import Electronics from "./components/Electronics"
import Fashion from "./components/Fashion"
import Wishlist from "./components/Wishlist"
import Checkout from "./components/Checkout"
import OrderSuccess from "./components/OrderSuccess"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/fashion" element={<Fashion />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />



      </Routes>
    </BrowserRouter>
  )
}

export default App


