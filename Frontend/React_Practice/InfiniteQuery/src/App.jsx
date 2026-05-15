import React, { useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchProducts } from "./api/productApi";
import ProductCard from "./components/ProductCard";

const App = () => {
  let { data, fetchNextPage, hasNextPage, isLoading } = useInfiniteQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    getNextPageParam: (lastPage, pages) => {
      let total = lastPage.total;
      let loaded = pages.length * 40;

      // console.log("pages", pages );

      if (loaded >= total) return undefined;

      return pages.length + 1;
    },
  });

  console.log("data-->", data);

  useEffect(() => {
    let handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        fetchNextPage();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <div className="grid grid-cols-5 gap-3 p-5 bg-[#444]">
      {data.pages.map((page) =>
        page.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        )),
      )}
      {/* <div>
        {hasNextPage ? (
          <button
            onClick={fetchNextPage}
            className="px-4 py-1 bg-blue-500 rounded cursor-pointer text-white"
          >
            Load More
          </button>
        ) : null}
      </div> */}
    </div>
  );
};

export default App;
