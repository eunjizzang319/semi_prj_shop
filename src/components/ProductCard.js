import React from "react";

const ProductCard = ({ product, onProductClick }) => (
  <div
    className="bg-white rounded-lg shadow-lg overflow-hidden group cursor-pointer"
    onClick={() => onProductClick(product.id)}
  >
    <div className="relative">
      <img
        src={product.imageUrl}
        alt={`[${product.name} 이미지]`}
        className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <div className="p-6 text-center">
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="font-bold text-indigo-600 mt-2">{product.price}</p>
    </div>
  </div>
);

export default ProductCard;
