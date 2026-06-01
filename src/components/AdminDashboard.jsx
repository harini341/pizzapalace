import { useCart } from "../context/CartContext";

export default function AdminDashboard() {
  const { orders, updateOrderStatus } = useCart();

  return (
    <div style={page}>
      <h1>👨‍💼 Admin Dashboard</h1>

      {orders.length === 0 ? (
        <p>No Orders Yet</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={card}>
            <h3>Order ID: {order.id}</h3>

            {order.items.map((item, i) => (
              <p key={i}>🍕 {item.name}</p>
            ))}

            <p>Status: {order.status}</p>

            <button
              onClick={() => updateOrderStatus(order.id, "Accepted")}
              style={{ ...btn, background: "green" }}
            >
              Accept
            </button>

            <button
              onClick={() =>
                updateOrderStatus(order.id, "Not Available")
              }
              style={{ ...btn, background: "orange" }}
            >
              Not Available
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const page = {
  background: "#111",
  color: "white",
  minHeight: "100vh",
  padding: "20px",
};

const card = {
  background: "#222",
  padding: "15px",
  margin: "10px 0",
  borderRadius: "10px",
};

const btn = {
  marginRight: "10px",
  padding: "8px 15px",
  border: "none",
  cursor: "pointer",
};