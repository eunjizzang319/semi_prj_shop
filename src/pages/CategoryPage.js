import React from "react";
import { useParams, useOutletContext } from "react-router-dom"; // 👈 useParams와 useOutletContext 사용
import ProductCard from "../components/ProductCard";
import { ALL_PRODUCTS } from "../data/products";

const CategoryPage = () => {
  const { main, sub } = useParams(); // URL에서 main과 sub 카테고리 값을 가져옴
  const { onNavigate } = useOutletContext(); // App.js의 contextProps를 가져옴

  const products = ALL_PRODUCTS.filter((p) => {
    if (sub) return p.category.main === main && p.category.sub === sub;
    return p.category.main === main;
  });
  const title = sub ? `${main} > ${sub}` : main;

  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={(id) => onNavigate("product", { productId: id })}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryPage;
