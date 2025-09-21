import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { FaTrashAlt } from "react-icons/fa"; 
import { MdShoppingCart } from "react-icons/md"; 

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="p-6 pb-24 bg-gray-100 min-h-screen relative">
      {/* Page Header */}
      <div className="flex items-center justify-center mb-6">
        <MdShoppingCart className="text-3xl text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold">Your Cart</h2>
      </div>

      {/* Empty Cart */}
      {cart.length === 0 ? (
        <p className="text-gray-600 text-center">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between"
            >
              {/* Product Info */}
              <div>
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="text-gray-500 text-sm">{product.category}</p>
                <p className="text-blue-600 font-bold mt-1">₹{product.price}</p>
              </div>

              {/* Remove Icon */}
              <button
                onClick={() => removeFromCart(product.id)}
                className="text-red-600 hover:text-red-800 transition"
                title="Remove from Cart"
              >
                <FaTrashAlt size={20} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Sticky Bottom Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-white shadow-md border-t p-4 flex items-center justify-between z-50">
          <div>
            <p className="text-gray-600 text-sm">
              {cart.length} {cart.length === 1 ? "item" : "items"}
            </p>
            <p className="text-lg font-bold text-blue-600">Total: ₹{totalPrice}</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
