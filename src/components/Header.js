import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { HiShoppingCart } from "react-icons/hi";
import { IoHeart } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { cart, favorites } = useContext(CartContext);
  const navigate = useNavigate();
  const handleLogoClick = () => {
    navigate("/");
  }
  const handleCartClick = () => {
    navigate("/cart");
  }
const handleFavoritesClick = () => {
    navigate("/favorites");
  }
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
     
      <h1 className="text-l md:text-xl font-bold cursor-pointer" onClick={handleLogoClick}>Product Catalog</h1>

  
      <div className="flex items-center space-x-6">
     
        <div className="relative cursor-pointer hover:text-red-300 transition">
          <IoHeart size={26} onClick={handleFavoritesClick} />
          {favorites.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {favorites.length}
            </span>
          )}
        </div>

    
        <div className="relative cursor-pointer hover:text-yellow-300 transition">
          <HiShoppingCart size={28} onClick={handleCartClick} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cart.length}
            </span>
          )}
        </div>

        <button className="bg-white text-blue-600 px-3 md:px-4 py-1.5 md:py-2 rounded font-medium hover:bg-gray-100 transition">
          Login
        </button>
      </div>
    </header>
  );
};

export default Header;
