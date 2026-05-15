const ProductCard = ({ product }) => {
  return (
    <div className="w-64 border border-gray-200 rounded-xl bg-white flex flex-col">
      <div className="flex items-center justify-center h-48 p-6">
        <img
          src={product.images[0]}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-gray-400 capitalize mb-1">
          {product.category}
        </p>
        <p className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 leading-snug">
          {product.title}
        </p>

        <div className="flex items-center gap-1 text-xs text-gray-400 mb-2">
          <span className="text-amber-400">★</span>
          {product.rating}
        </div>

        <p className="text-lg font-semibold text-gray-900 mt-auto mb-3">
          ${product.price.toFixed(2)}
        </p>

        <button className="w-full py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
