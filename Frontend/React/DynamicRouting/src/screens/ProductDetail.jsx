import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const ProductDetail = () => {
  let { id } = useParams();

  let [clickedProduct, setClickedProduct] = useState([]);
  let [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      (async () => {
        try {
          let res = await axios.get(`https://dummyjson.com/products/${id}`);
          setClickedProduct(res.data);
          setLoading(false);
        } catch (error) {
          console.log("Error in API call", error);
        }
      })();
    }
    setLoading(true);
  }, [id]);

  if (loading)
    return <h1 className="text-3xl font-semibold text-center">Loading...</h1>;

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <div className="w-[20%]">
        <img src={clickedProduct.images} alt="" />
      </div>
      <h2 className="text-2xl font-bold">{clickedProduct.title}</h2>
      <p className="mt-3 text-lg font-semibold">{clickedProduct.description}</p>
    </div>
  );
};

export default ProductDetail;
