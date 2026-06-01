import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, placeOrder } = useCart(); // ✅ IMPORTANT CHANGE
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => {
    return sum + (item.price || 0);
  }, 0);

  const handleOrder = () => {
    placeOrder(); // 📦 send to admin orders

    alert("🎉 Order Placed Successfully!");

    navigate("/menu"); // back to menu
  };

  return (
    <div style={page}>
      <h1>🧾 Checkout Page</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty 🍕</p>
      ) : (
        <>
          {/* ITEMS */}
          {cart.map((item, index) => (
            <div key={index} style={card}>
              <img src={item.img} style={img} />

              <div>
                <h3>{item.name}</h3>
                <p>⭐ {item.rating}</p>
                <p>₹{item.price}</p>
              </div>
            </div>
          ))}

          {/* TOTAL */}
          <h2 style={{ marginTop: "20px" }}>
            Total: ₹{total}
          </h2>

          {/* PLACE ORDER */}
          <button onClick={handleOrder} style={btn}>
            Place Order 🍕
          </button>
        </>
      )}
    </div>
  );
}

/* 🎨 STYLES */

const page = {
  background: "#111",
  color: "white",
  minHeight: "100vh",
  padding: "20px",
};

const card = {
  display: "flex",
  gap: "15px",
  margin: "10px 0",
  background: "#222",
  padding: "10px",
  borderRadius: "10px",
  alignItems: "center",
};

const img = {
  width: "80px",
  height: "80px",
  objectFit: "cover",
  borderRadius: "10px",
};

const btn = {
  marginTop: "20px",
  padding: "12px 25px",
  background: "green",
  color: "white",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
  borderRadius: "8px",
};