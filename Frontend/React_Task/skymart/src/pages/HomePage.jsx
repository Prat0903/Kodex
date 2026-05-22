import React from "react";
import {
  ShoppingBag,
  TrendingUp,
  Star,
  Tag,
  ArrowRight,
  Package,
} from "lucide-react";
import Button from "../components/Button";
import { useNavigate } from "react-router";

const HomePage = () => {
  let navigate = useNavigate();

  const stats = [
    {
      icon: <ShoppingBag size={20} />,
      iconBg: "bg-[#BAE301]/20 text-[#BAE301]",
      value: "0",
      label: "Cart Items",
      sub: "In your bag",
    },
    {
      icon: <TrendingUp size={20} />,
      iconBg: "bg-blue-500/20 text-blue-400",
      value: "$0.00",
      label: "Cart Value",
      sub: "Ready to checkout",
    },
    {
      icon: <Star size={20} />,
      iconBg: "bg-yellow-500/20 text-yellow-400",
      value: "5",
      label: "Top Products",
      sub: "Highly rated",
    },
    {
      icon: <Tag size={20} />,
      iconBg: "bg-purple-500/20 text-purple-400",
      value: "6",
      label: "Categories",
      sub: "To explore",
    },
  ];

  const categories = [
    { emoji: "🖥️", name: "Electronics", count: 17 },
    { emoji: "📦", name: "Clothing", count: 2 },
    { emoji: "📦", name: "Furniture", count: 3 },
    { emoji: "📦", name: "Home", count: 14 },
    { emoji: "📦", name: "Sports", count: 8 },
    { emoji: "📦", name: "Accessories", count: 6 },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white px-22 py-12 space-y-8 mt-10">
      {/* Hero Banner */}
      <div
        className="relative rounded-2xl border border-white/10 p-10 overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          backgroundColor: "#111111",
        }}
      >
        <div className="flex items-start justify-between">
          {/* Left */}
          <div className="max-w-lg">
            <p className="text-[#BAE301] text-xs font-semibold tracking-widest uppercase mb-3">
              Good Evening 🤚
            </p>
            <h1 className="text-5xl font-extrabold leading-tight mb-4">
              Welcome back,
              <br />
              <span className="text-[#BAE301]">Prateek!</span>
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Discover today's picks — hand-curated products across electronics,
              fashion, and more.
            </p>
            <div className="flex gap-3">
              <Button className="flex items-center gap-2 bg-[#BAE301] text-black font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-[#c9f500] transition-colors">
                Shop Now <ArrowRight size={16} />{" "}
              </Button>
              <Button className="flex items-center gap-2 border bg-transparent border-white/20 text-white text-sm px-5 py-2.5 rounded-full hover:bg-white/5 transition-colors">
                View All Products
              </Button>
            </div>
          </div>

          {/* Right — Info Cards */}
          <div className="flex flex-col gap-5 min-w-45 items-center my-auto">
            <div className="bg-[#BAE301]/10 border border-[#BAE301]/30 rounded-xl px-6 py-4 text-center">
              <p className="text-[#BAE301] text-3xl font-extrabold">20+</p>
              <p className="text-gray-400 text-xs mt-1">Products Available</p>
            </div>
            <div className="bg-white border border-white/10 rounded-xl px-6 py-4 text-center">
              <p className="text-black text-2xl font-extrabold">Free</p>
              <p className="text-gray-500 text-xs mt-1">Delivery on ₹999+</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-[#111111] border border-white/10 rounded-2xl px-5 py-4 flex items-center gap-4 hover:border-white/20 transition-colors"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg}`}
            >
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-bold leading-tight">{stat.value}</p>
              <p className="text-white text-xs font-medium">{stat.label}</p>
              <p className="text-gray-500 text-xs">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Shop by Category */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Shop by Category</h2>
          <button
            onClick={() => navigate("/dashboard/shop")}
            className="text-[#BAE301] text-sm font-medium flex items-center gap-1 hover:underline"
          >
            View All <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] hover:shadow-lg transition-all"
            >
              <span className="text-4xl">{cat.emoji}</span>
              <p className="text-black font-semibold text-sm">{cat.name}</p>
              <p className="text-gray-400 text-xs">{cat.count} items</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
