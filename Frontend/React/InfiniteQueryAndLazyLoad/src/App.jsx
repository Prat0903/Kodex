import { useInfiniteQuery } from "@tanstack/react-query";
import React from "react";
import { fetchProducts } from "./api/productApi";
import ProductCard from "./components/ProductCard";

const App = () => {
  let { data, fetchNextPage, hasNextPage, isLoading } = useInfiniteQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    getNextPageParam: (lastPage, pages) => {
      return pages.length + 1;
    },
  });

  console.log("this is data -->", data);

  if (isLoading)
    return (
      <h1 className="text-5xl font-semibold tracking-tight font-[helvetica] absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] ">
        Loading...
      </h1>
    );

  return (
    <div className="grid grid-cols-5 p-3 gap-4 bg-[#666]">
      {data.pages[0].products.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
      <div>
        <button
          onClick={fetchNextPage}
          className="px-4 py-1 bg-blue-600 text-white font-[helvetica] rounded cursor-pointer"
        >
          Load More
        </button>
      </div>
    </div>
  );
};

export default App;
