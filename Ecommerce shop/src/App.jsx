
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const RATE = 85;

function priceINR(price) {
  return "₹" + Math.round(price * RATE).toLocaleString("en-IN");
}

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopease-cart")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState("home");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => {
        if (!res.ok) throw new Error("Could not load products");
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(() => alert("Products could not load. Check your internet connection."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
  }, [cart]);

  const categories = [
    "All",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing"
  ];

  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }, [products, search, category, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function addToCart(product) {
    setCart(previous => {
      const exists = previous.find(item => item.id === product.id);

      if (exists) {
        return previous.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });

    alert("Product added to cart!");
  }

  function buyNow(product) {
    addToCart(product);
    setSelected(null);
    setPage("cart");
  }

  function changeQuantity(id, amount) {
    setCart(previous =>
      previous
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  function removeItem(id) {
    setCart(previous => previous.filter(item => item.id !== id));
  }

  function checkout() {
    if (!cart.length) return;
    setPage("checkout");
  }

  function placeOrder(event) {
    event.preventDefault();
    alert("Demo order placed successfully!");
    setCart([]);
    setPage("home");
  }

  return (
    <div className="shop">

      {/* NAVBAR */}
      <header className="navbar">
        <h2 className="logo" onClick={() => setPage("home")}>
          zylo
        </h2>

        <nav>
          <button className="nav-link" onClick={() => setPage("home")}>
            Home
          </button>
          <button className="nav-link" onClick={() => setPage("home")}>
            Shop
          </button>
          <button className="nav-link" onClick={() => setPage("cart")}>
            Cart 🛒 ({cartCount})
          </button>
        </nav>
      </header>

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <section className="hero">
            <div>
              <p className="hero-tag">Discover More.Shop Better</p>
              <h1>Discover Products<br />You'll Love!</h1>
              <p>Shop your favourite products at amazing prices.</p>
              <button onClick={() =>
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth"
                })
              }>
                Shop Now →
              </button>
            </div>
            <div className="hero-icon">🛍️</div>
          </section>

          <main className="container" id="products">
            <h2>Shop by Category</h2>

            <div className="categories">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={category === cat ? "active" : ""}
                  onClick={() => setCategory(cat)}
                >
                  {cat === "All" ? "All Products" : cat}
                </button>
              ))}
            </div>

            <div className="section-heading">
              <div>
                <h2>Our Products</h2>
                <p>{filteredProducts.length} products available</p>
              </div>

              <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            <input
              className="search"
              placeholder="🔍 Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            {loading ? (
              <h3 className="center">Loading products...</h3>
            ) : filteredProducts.length === 0 ? (
              <h3 className="center">No products found.</h3>
            ) : (
              <div className="product-grid">
                {filteredProducts.map(product => (
                  <div className="product-card" key={product.id}>
                    <div
                      className="product-image"
                      onClick={() => setSelected(product)}
                    >
                      <img src={product.image} alt={product.title} />
                    </div>

                    <p className="category-name">{product.category}</p>

                    <h3>{product.title}</h3>

                    <p className="rating">
                      ⭐ {product.rating.rate} ({product.rating.count})
                    </p>

                    <h3 className="price">
                      {priceINR(product.price)}
                    </h3>

                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>

                    <button
                      className="buy-button"
                      onClick={() => buyNow(product)}
                    >
                      Buy Now
                    </button>

                    <button
                      className="details-button"
                      onClick={() => setSelected(product)}
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            )}
          </main>
        </>
      )}

      {/* PRODUCT DETAILS */}
      {selected && page === "home" && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="product-modal" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>
              ✕
            </button>
            <img src={selected.image} alt={selected.title} />
            <div>
              <p>{selected.category}</p>
              <h2>{selected.title}</h2>
              <p>⭐ {selected.rating.rate} / 5</p>
              <h2 className="price">{priceINR(selected.price)}</h2>
              <p>{selected.description}</p>
              <button onClick={() => addToCart(selected)}>
                Add to Cart
              </button>
              <button className="buy-button" onClick={() => buyNow(selected)}>
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART PAGE */}
      {page === "cart" && (
        <main className="container">
          <h1>My Shopping Cart 🛒</h1>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <h2>Your cart is empty!</h2>
              <p>Start shopping and add your favourite products.</p>
              <button onClick={() => setPage("home")}>Continue Shopping</button>
            </div>
          ) : (
            <div className="cart-layout">
              <div>
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.title} />
                    <div className="cart-info">
                      <h3>{item.title}</h3>
                      <p>{priceINR(item.price)}</p>

                      <div className="quantity">
                        <button onClick={() => changeQuantity(item.id, -1)}>
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => changeQuantity(item.id, 1)}>
                          +
                        </button>
                      </div>

                      <button
                        className="remove"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary">
                <h2>Order Summary</h2>
                <p>Items: {cartCount}</p>
                <h2>Total: {priceINR(total)}</h2>
                <button onClick={checkout}>Proceed to Checkout</button>
                <button className="continue" onClick={() => setPage("home")}>
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </main>
      )}

      {/* CHECKOUT PAGE */}
      {page === "checkout" && (
        <main className="container checkout">
          <h1>Checkout</h1>
          <form onSubmit={placeOrder}>
            <h2>Delivery Details</h2>
            <input placeholder="Full Name" required />
            <input type="tel" placeholder="Phone Number" required />
            <textarea placeholder="Delivery Address" required />
            <h2>Order Total: {priceINR(total)}</h2>
            <button type="submit">Place Demo Order</button>
            <p>Demo checkout only. No real payment is processed.</p>
          </form>
        </main>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <h2>zylo</h2>
        <p>Your favourite shopping destination.</p>
        <p>© 2026 zylo. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
