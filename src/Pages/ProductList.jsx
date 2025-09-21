import React, { useContext, useState } from "react";
import { ProductContext } from "../Context/ProductContext";
import { CartContext } from "../Context/CartContext";
import { IoHeartOutline, IoHeart } from "react-icons/io5";
import { HiShoppingCart } from "react-icons/hi";

const ProductList = () => {
  const { products } = useContext(ProductContext);
  const { cart, favorites, addToCart, removeFromCart, addToFavorites, removeFromFavorites } =
    useContext(CartContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <h2 className="sm:text-2xl font-bold mb-6 text-center text-gray-800">Shop Our Products</h2>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0 md:space-x-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-1/3  px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => {
            const isFavorite = favorites.find((item) => item.id === product.id);
            const isInCart = cart.find((item) => item.id === product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative"
              >
                {/* Product Image */}
               

                {/* Heart Icon */}
                <button
                  onClick={() =>
                    isFavorite ? removeFromFavorites(product.id) : addToFavorites(product)
                  }
                  className="absolute top-3 right-3 text-2xl focus:outline-none transform hover:scale-110 transition-transform"
                >
                  {isFavorite ? <IoHeart className="text-red-600" /> : <IoHeartOutline />}
                </button>

               

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-1 text-gray-800">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{product.category}</p>
                  <p className="text-blue-600 font-bold text-lg mb-4">₹{product.price}</p>

                  {/* Buttons */}
                  <div className="flex flex-col space-y-2">
                    <button
                      onClick={() =>
                        isInCart ? removeFromCart(product.id) : addToCart(product)
                      }
                      className={`w-full px-3 py-2 rounded ${
                        isInCart ? "bg-gray-500 hover:bg-gray-600" : "bg-blue-600 hover:bg-blue-700"
                      } text-white font-semibold transition-colors duration-300`}
                    >
                      {isInCart ? "Remove from Cart" : "Add to Cart"}
                    </button>

                    
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500 col-span-full">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default ProductList;
