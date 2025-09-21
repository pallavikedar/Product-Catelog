import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { HeartOff, ShoppingBag, ShoppingCart } from "lucide-react"; // Professional icons

const Favorites = () => {
  const { favorites, removeFromFavorites, addToCart, cart } =
    useContext(CartContext);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="flex items-center justify-center mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-red-500">
          <ShoppingBag className="w-6 h-6" /> Your Favorites
        </h2>
      </div>

      {/* Empty State */}
      {favorites.length === 0 ? (
        <p className="text-gray-600 text-center text-lg">
          You have no favorite items yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((product) => {
            const isInCart = cart.find((item) => item.id === product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between hover:shadow-lg transition"
              >
                {/* Product Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-sm">{product.category}</p>
                  <p className="text-blue-600 font-bold mt-2 text-lg">
                    ₹{product.price}
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center justify-between">
                  {/* Remove Favorite */}
                  <button
                    onClick={() => removeFromFavorites(product.id)}
                    className="p-2 rounded-full bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-500 transition"
                    title="Remove from Favorites"
                  >
                    <HeartOff className="w-5 h-5" />
                  </button>

                  {/* Add to Cart / Already in Cart */}
                  <button
                    onClick={() => (isInCart ? null : addToCart(product))}
                    disabled={isInCart}
                    className={`p-2 rounded-full transition ${
                      isInCart
                        ? "bg-green-100 text-green-600 cursor-not-allowed"
                        : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                    }`}
                    title={isInCart ? "Already in Cart" : "Add to Cart"}
                  >
                    {isInCart ? (
                      <ShoppingCart className="w-5 h-5" />
                    ) : (
                      <ShoppingBag className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Favorites;
