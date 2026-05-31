import { useState } from "react";
import axios from "axios";

const App = () => {
  let [formData, setFormData] = useState({});

  let handleSubmit = async (e) => {
    try {
      e.preventDefault();
      console.log(formData);
      let res = await axios.post(
        "http://localhost:3000/create-product",
        formData,
      );
      console.log(res);
    } catch (error) {
      console.log("Error in post API", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center px-4 py-10">
      <form onSubmit={handleSubmit} className="w-full max-w-xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Product Form</h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill in the details below to add a new product.
          </p>
        </div>

        {/* Product Details */}
        <fieldset className="bg-white border border-gray-200 rounded-2xl p-6 mb-4">
          <legend className="text-xs font-semibold uppercase tracking-widest text-gray-400 px-1 mb-4">
            Product Details
          </legend>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name
            </label>
            <input
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
              }}
              type="text"
              placeholder="Enter product name"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Description
            </label>
            <textarea
              onChange={(e) => {
                setFormData({ ...formData, description: e.target.value });
              }}
              placeholder="Enter product description"
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Category
            </label>
            <select
              onChange={(e) => {
                setFormData({ ...formData, category: e.target.value });
              }}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition bg-white"
            >
              <option value="">Select a category</option>
              <option value="MEN">Men</option>
              <option value="WOMEN">Women</option>
              <option value="KIDS">Kids</option>
            </select>
          </div>
        </fieldset>

        {/* Price */}
        <fieldset className="bg-white border border-gray-200 rounded-2xl p-6 mb-4">
          <legend className="text-xs font-semibold uppercase tracking-widest text-gray-400 px-1 mb-4">
            Price
          </legend>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount
              </label>
              <input
                onChange={(e) => {
                  setFormData({ ...formData, amount: Number(e.target.value) });
                }}
                type="number"
                placeholder="0.00"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Currency
              </label>
              <select
                onChange={(e) => {
                  setFormData({ ...formData, currency: e.target.value });
                }}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition bg-white"
              >
                <option value="">Select a currency</option>
                <option value="INR">INR — ₹</option>
                <option value="USD">USD — $</option>
              </select>
            </div>
          </div>
        </fieldset>

        {/* Stock */}
        <fieldset className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
          <legend className="text-xs font-semibold uppercase tracking-widest text-gray-400 px-1 mb-4">
            Inventory
          </legend>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock
            </label>
            <input
              onChange={(e) => {
                setFormData({ ...formData, stock: Number(e.target.value) });
              }}
              type="number"
              placeholder="Enter stock quantity"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
            />
          </div>
        </fieldset>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <button className="px-5 py-2 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-700 active:scale-95 transition">
            Submit Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default App;
