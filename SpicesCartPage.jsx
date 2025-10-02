const { useState } = React;

function SpicesCartPage() {
  const [cart, setCart] = useState([
    {
      id: 1,
      name: "Turmeric Powder",
      description: "Premium organic turmeric with rich golden color",
      weight: "200g",
      price: 250,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1583638833786-2b9e7a8b5b6a?w=300&h=300&fit=crop&crop=center",
    },
    {
      id: 2,
      name: "Red Chilli Powder",
      description: "Spicy red chilli for authentic Indian flavors",
      weight: "100g",
      price: 150,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1601001435828-419e309a2f53?w=300&h=300&fit=crop&crop=center",
    },
    {
      id: 3,
      name: "Cumin Seeds",
      description: "Whole cumin seeds for tempering and aroma",
      weight: "100g",
      price: 120,
      quantity: 3,
      image:
        "https://images.unsplash.com/photo-1583638338138-6b2d6851b374?w=300&h=300&fit=crop&crop=center",
    },
    {
      id: 4,
      name: "Black Pepper",
      description: "Freshly ground black peppercorns",
      weight: "100g",
      price: 220,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1542838132-92ffcb5f0927?w=300&h=300&fit=crop&crop=center",
    },
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert(
      `Proceeding to checkout! Total: PKR ${(getTotalPrice() * 1.18).toFixed(
        0
      )} (incl. tax)`
    );
  };

  const handleContinueShopping = () => {
    alert("Continuing shopping...");
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Sticky Top Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">SpiceHaven</h1>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-500 hover:text-gray-900">🔍</button>
              <button className="p-2 text-gray-500 hover:text-gray-900">👤</button>
              <button className="relative p-2 text-gray-500 hover:text-gray-900">
                🛒
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#008E48] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Cart */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
            {cart.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
                <p className="text-gray-500 mb-6">
                  Discover our premium spices and add some to your cart!
                </p>
                <button
                  onClick={handleContinueShopping}
                  className="bg-[#008E48] hover:bg-[#006d38] text-white px-6 py-3 rounded-lg font-medium"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-sm border p-4 flex items-center space-x-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-base font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-600">
                        {item.description} • {item.weight}
                      </p>
                      <p className="text-base font-bold">PKR {item.price}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="px-2 py-1 bg-gray-100 rounded"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="px-2 py-1 bg-gray-100 rounded"
                      >
                        +
                      </button>
                      <p className="font-bold">PKR {item.price * item.quantity}</p>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 ml-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Summary */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold mb-4">Cart Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span>Subtotal ({getTotalItems()} items):</span>
                <span className="font-semibold">PKR {getTotalPrice()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping:</span>
                <span className="text-[#008E48] font-medium">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax (18%):</span>
                <span className="font-semibold">
                  PKR {Math.round(getTotalPrice() * 0.18)}
                </span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-[#008E48]">
                  PKR {(getTotalPrice() * 1.18).toFixed(0)}
                </span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-[#008E48] hover:bg-[#006d38] text-white py-3 rounded-lg font-bold"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
