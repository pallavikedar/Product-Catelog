import React, { createContext, useState } from "react";


export const ProductContext = createContext();


const initialProducts = [
  { id: 1, name: "Pain Relief Tablets", category: "Pharmacy", price: 120 },
  { id: 2, name: "Men’s Shirt", category: "Garments", price: 899 },
  { id: 3, name: "Running Shoes", category: "Shoes", price: 2500 },
];


export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);

  const addProduct = (product) => {
    setProducts([...products, { id: Date.now(), ...product }]);
  };

  const removeProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, removeProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
