import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Menu() {
  const { addToCart } = useCart();

  const pizzas = [
    { name: "Margherita", price: 199, rating: 4.5, img: "/pp1.png", type: "pizza" },
    { name: "Pepperoni", price: 299, rating: 4.7, img: "/pp2.png", type: "pizza" },
    { name: "Cheese Burst", price: 249, rating: 4.6, img: "/pp3.png", type: "pizza" },
    { name: "Veg Supreme", price: 279, rating: 4.4, img: "/pp4.png", type: "pizza" },
    { name: "Farmhouse", price: 259, rating: 4.3, img: "/pp5.png", type: "pizza" },
    { name: "BBQ Chicken", price: 349, rating: 4.8, img: "/pp6.png", type: "pizza" },
    { name: "Mexican Spicy", price: 319, rating: 4.5, img: "/pp7.png", type: "pizza" },
    { name: "Double Cheese", price: 299, rating: 4.6, img: "/pp8.png", type: "pizza" },
    { name: "Paneer Tikka", price: 279, rating: 4.4, img: "/pp9.png", type: "pizza" },
    { name: "Italian Classic", price: 339, rating: 4.7, img: "/pp10.png", type: "pizza" },
  ];

  const cocktails = [
    { name: "Mojito", price: 149, rating: 4.6, img: "/cocktail1.png", type: "cocktail" },
    { name: "Blue Lagoon", price: 179, rating: 4.5, img: "/cocktail2.png", type: "cocktail" },
    { name: "Sunset Punch", price: 199, rating: 4.7, img: "/cocktail3.png", type: "cocktail" },
    { name: "Virgin Mary", price: 159, rating: 4.3, img: "/cocktail4.png", type: "cocktail" },
    { name: "Fruit Blast", price: 149, rating: 4.4, img: "/cocktail5.png", type: "cocktail" },
  ];

  return (
    <div style={page}>
      {/* 🛒 TOP BAR */}
      <div style={topBar}>
        <h2 style={{ color: "white" }}>🍕 Menu</h2>

        <Link to="/cart">
          <button style={cartBtn}>🛒 Cart</button>
        </Link>
      </div>

      {/* TITLE */}
      <h1 style={{ color: "white", textAlign: "center", padding: "10px" }}>
        🍕 Pizza & 🍹 Cocktails Menu
      </h1>

      {/* PIZZAS */}
      <h2 style={title}>🍕 Pizzas</h2>
      <div style={grid}>
        {pizzas.map((item, index) => (
          <div key={index} style={itemBox}>
            <img src={item.img} style={imgStyle} />

            <div style={overlay}>
              <h3>{item.name}</h3>
              <p>⭐ {item.rating}</p>
              <p>₹{item.price}</p>

              <button
                onClick={() => addToCart(item)}
                style={btn}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* COCKTAILS */}
      <h2 style={title}>🍹 Cocktails</h2>
      <div style={grid}>
        {cocktails.map((item, index) => (
          <div key={index} style={itemBox}>
            <img src={item.img} style={imgStyle} />

            <div style={overlay}>
              <h3>{item.name}</h3>
              <p>⭐ {item.rating}</p>
              <p>₹{item.price}</p>

              <button
                onClick={() => addToCart(item)}
                style={btn}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 🎨 STYLES */

const page = {
  background: "#111",
  minHeight: "100vh",
  paddingBottom: "50px",
};

const topBar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 20px",
};

const cartBtn = {
  background: "red",
  color: "black",
  padding: "10px 20px",
  border: "none",
  borderRadius: "20px",
  cursor: "pointer",
  fontWeight: "bold",
};

const title = {
  color: "white",
  marginLeft: "20px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(5, 1fr)",
  gap: "15px",
  padding: "20px",
};

const itemBox = {
  position: "relative",
  borderRadius: "10px",
  overflow: "hidden",
};

const imgStyle = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
};

const overlay = {
  position: "absolute",
  bottom: 0,
  background: "rgba(0,0,0,0.6)",
  color: "white",
  width: "100%",
  padding: "10px",
  fontSize: "14px",
};

const btn = {
  marginTop: "5px",
  padding: "5px 10px",
  background: "red",
  color: "black",
  border: "none",
  cursor: "pointer",
  borderRadius: "5px",
  fontWeight: "bold",
};