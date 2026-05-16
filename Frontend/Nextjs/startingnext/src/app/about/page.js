import Link from "next/link";
import React from "react";

const About = async () => {
  let res = await fetch("https://fakestoreapi.com/products");
  let products = await res.json();

//   console.log("products-->", products);

  return (
    <div className="p-5 flex flex-col gap-3">
      <h1>This is About</h1>
      {products.map((product) => (
        <Link key={product.id} href={`/about/${product.id}/detail`}>
          <h1>{product.title}</h1>
        </Link>
      ))}
    </div>
  );
};

export default About;
