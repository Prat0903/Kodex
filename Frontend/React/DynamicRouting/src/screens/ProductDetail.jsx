import axios from "axios";
import React, { useEffect, useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router";

const ProductDetail = () => {
  let { id } = useParams();
  let navigate = useNavigate();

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
    <div className="h-screen flex flex-col items-center gap-5">
      <div className="w-[20%]">
        <img src={clickedProduct.images} alt="" />
      </div>
      <h2 className="text-2xl font-bold">{clickedProduct.title}</h2>
      <p className="mt-3 text-lg font-semibold">{clickedProduct.description}</p>
      <div>
        <button
          className="px-3 py-1 rounded-lg bg-mauve-500 cursor-pointer"
          onClick={() => {
            navigate(`/product/${id}/more`);
          }}
        >
          Know More
        </button>
        <Outlet />
      </div>
    </div>
  );
};

export default ProductDetail;
