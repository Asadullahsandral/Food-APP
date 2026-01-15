import React from "react";
import { useAppContext } from "../context/Context";
import ProductCard from "./ProductCard";
// import { useAppContext } from "../context/AppContext";

function BestSeller() {
  const { products } = useAppContext();

  return (
    <div className="mt-16">
      <p className="text-2xl md:text-3xl font-medium">Best Seller</p>
      <div className="my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 items-center justify-center">
        {(products || [])
          .filter((product) => product && product.inStock)
          .slice(0, 5)
          .map((product, index) => {
            return <ProductCard key={index} product={product} />;
          })}
      </div>
    </div>
  );
}

export default BestSeller;
