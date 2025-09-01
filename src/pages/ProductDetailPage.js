import React from "react";
import { useParams, useOutletContext } from "react-router-dom"; // 👈 useParams와 useOutletContext 사용
import { ALL_PRODUCTS } from "../data/products";

const ProductDetailPage = () => {
  const { productId } = useParams(); // URL에서 productId 값을 가져옴
  const { onNavigate } = useOutletContext();

  const product = ALL_PRODUCTS.find((p) => p.id === parseInt(productId)); // 문자열을 숫자로 변환

  if (!product)
    return (
      <div className="container mx-auto py-16 text-center">
        <h2 className="text-2xl font-bold">상품을 찾을 수 없습니다.</h2>
        <button
          onClick={() => onNavigate("home")}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded"
        >
          홈으로 돌아가기
        </button>
      </div>
    );
  return (
    <div className="container mx-auto py-16 px-6">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-1/2">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-4">{product.name}</h2>
          <p className="text-2xl text-indigo-600 font-semibold mb-6">
            {product.price}
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            {product.description}
          </p>
          <button className="w-full max-w-xs bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition text-lg">
            장바구니에 담기
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
