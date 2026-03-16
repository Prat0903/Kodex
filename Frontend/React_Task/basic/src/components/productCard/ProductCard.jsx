import React from "react";
import "./ProductCard.css";

const ProductCard = ({ products }) => {
  // console.log(products)
  return (
    <div className="product-container">
      {products.map((product) => {
        return (
          <div className="product">
            <div className="img-container">
              <img src={product.image} alt="" />
            </div>
            <div className="content">
              <h3>{product.name}</h3>
              <h4>{product.category}</h4>
              <h5>₹{product.price}</h5>
              <button>Add to cart</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductCard;
