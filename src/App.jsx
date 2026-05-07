import { useState } from "react";

const products = [
    {
        id: 1,
        name: "Luxury Green Bag",
        price: 1200,
        image:
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    },

    {
        id: 2,
        name: "Black Elegant Bag",
        price: 950,
        image:
            "https://images.unsplash.com/photo-1594223274512-ad4803739b7c",
    },

    {
        id: 3,
        name: "Classic Leather Bag",
        price: 1500,
        image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
];

function App() {

    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    const removeFromCart = (index) => {
        const updatedCart = [...cart];
        updatedCart.splice(index, 1);
        setCart(updatedCart);
    };

    const totalPrice = cart.reduce(
        (total, item) => total + item.price,
        0
    );

    return (
        <div
            style={{
                backgroundColor: "#121212",
                minHeight: "100vh",
                color: "white",
                fontFamily: "Arial",
            }}
        >

            {/* Navbar */}
            <nav
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    padding: "20px 40px",
                    backgroundColor: "#0f3d2e",
                    position: "sticky",
                    top: "0",
                    zIndex: "1000",
                }}
            >

                <h1
                    style={{
                        fontSize: "32px",
                        letterSpacing: "4px",
                        fontWeight: "bold",
                    }}
                >
                    OH MY BAG
                </h1>

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        fontSize: "18px",
                    }}
                >
                    <p style={{ cursor: "pointer" }}>Home</p>
                    <p style={{ cursor: "pointer" }}>Products</p>

                    <p style={{ cursor: "pointer" }}>
                        Cart ({cart.length})
                    </p>
                </div>

            </nav>

            {/* Hero Section */}
            <div
                style={{
                    textAlign: "center",
                    padding: "60px 20px",
                }}
            >

                <h2
                    style={{
                        fontSize: window.innerWidth < 600 ? "32px" : "50px",
                        marginBottom: "20px",
                    }}
                >
                    Elevate Your Style
                </h2>

                <p
                    style={{
                        color: "gray",
                        fontSize: "20px",
                    }}
                >
                    Luxury bags crafted for elegance and confidence.
                </p>

            </div>

            {/* Products */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        window.innerWidth < 600
                            ? "1fr"
                            : "repeat(auto-fit,minmax(250px,1fr))",
                    gap: "20px",
                    padding: window.innerWidth < 600 ? "20px" : "40px",
                }}
            >

                {products.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            backgroundColor: "#0f3d2e",
                            padding: "20px",
                            borderRadius: "20px",
                            transition: "0.4s",
                            cursor: "pointer",
                            boxShadow: "0 0 15px rgba(0,0,0,0.3)",
                        }}

                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform =
                                "translateY(-10px)";
                            e.currentTarget.style.boxShadow =
                                "0 0 25px rgba(15,61,46,0.8)";
                        }}

                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform =
                                "translateY(0)";
                            e.currentTarget.style.boxShadow =
                                "0 0 15px rgba(0,0,0,0.3)";
                        }}
                    >

                        <img
                            src={product.image}
                            alt=""
                            style={{
                                width: "100%",
                                borderRadius: "15px",
                                height: "300px",
                                objectFit: "cover",
                            }}
                        />

                        <h2
                            style={{
                                marginTop: "15px",
                            }}
                        >
                            {product.name}
                        </h2>

                        <p
                            style={{
                                color: "#d1d1d1",
                            }}
                        >
                            {product.price} EGP
                        </p>

                        <button
                            onClick={() => addToCart(product)}
                            style={{
                                backgroundColor: "#121212",
                                color: "white",
                                border: "none",
                                padding: "12px",
                                width: "100%",
                                borderRadius: "10px",
                                cursor: "pointer",
                                marginTop: "10px",
                                transition: "0.3s",
                                fontSize: "16px",
                            }}

                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor =
                                    "#145c45";
                            }}

                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor =
                                    "#121212";
                            }}
                        >
                            Add to Cart
                        </button>

                    </div>
                ))}
            </div>

            {/* Cart Section */}
            <div
                style={{
                    padding: "40px",
                }}
            >

                <h2
                    style={{
                        marginBottom: "20px",
                        fontSize: "35px",
                    }}
                >
                    Shopping Cart 🛒
                </h2>

                {cart.length === 0 ? (
                    <p style={{ color: "gray" }}>
                        Your cart is empty
                    </p>
                ) : (
                    <>
                        {cart.map((item, index) => (
                            <div
                                key={index}
                                style={{
                                    backgroundColor: "#1a1a1a",
                                    padding: "20px",
                                    marginBottom: "15px",
                                    borderRadius: "15px",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >

                                <div>
                                    <h3>{item.name}</h3>
                                    <p>{item.price} EGP</p>
                                </div>

                                <button
                                    onClick={() =>
                                        removeFromCart(index)
                                    }
                                    style={{
                                        backgroundColor: "#700000",
                                        color: "white",
                                        border: "none",
                                        padding: "10px 15px",
                                        borderRadius: "10px",
                                        cursor: "pointer",
                                    }}
                                >
                                    Remove
                                </button>

                            </div>
                        ))}

                        <h3
                            style={{
                                marginTop: "20px",
                                fontSize: "28px",
                            }}
                        >
                            Total: {totalPrice} EGP
                        </h3>

                        <button
                            style={{
                                marginTop: "20px",
                                backgroundColor: "#0f3d2e",
                                color: "white",
                                border: "none",
                                padding: "15px 25px",
                                borderRadius: "12px",
                                cursor: "pointer",
                                fontSize: "18px",
                            }}
                        >
                            Pay with InstaPay / Vodafone Cash
                        </button>
                        <div
                            style={{
                                marginTop: "20px",
                                backgroundColor: "#1a1a1a",
                                padding: "20px",
                                borderRadius: "15px",
                                lineHeight: "2"
                            }}
                        >

                            <h3>Payment Methods 💳</h3>

                            <p>
                                InstaPay: yourname@instapay
                            </p>

                            <p>
                                Vodafone Cash: 010XXXXXXXX
                            </p>

                            <p style={{color:"gray"}}>
                                After payment send screenshot on WhatsApp
                            </p>

                        </div>
                    </>
                )}

            </div>

        </div>
    );
}

export default App;