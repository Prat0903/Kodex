import React from "react";
import {
  Package,
  Users,
  Star,
  Truck,
  Zap,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import Button from "../components/Button";
import { useNavigate } from "react-router";

const stats = [
  { icon: <Package size={22} />, value: "20K+", label: "Products" },
  { icon: <Users size={22} />, value: "50K+", label: "Happy Customers" },
  { icon: <Star size={22} />, value: "4.9", label: "Avg. Rating" },
  {
    icon: <Truck size={22} />,
    value: "99%",
    label: "On-time Delivery",
  },
];

const values = [
  {
    icon: <ShieldCheck size={20} />,
    title: "Trust",
    desc: "Every product is verified for quality and authenticity before listing.",
  },
  {
    icon: <Truck size={20} />,
    title: "Speed",
    desc: "We obsess over delivery times so your orders arrive when promised.",
  },
  {
    icon: <HeartHandshake size={20} />,
    title: "Community",
    desc: "Built around real customer feedback, not just business metrics.",
  },
  {
    icon: <Star size={20} />,
    title: "Quality",
    desc: "We curate the best — no filler, no junk, just great products.",
  },
];

const team = [
  {
    name: "Aryan Shah",
    role: "Founder & CEO",
    initial: "A",
    color: "#c8f135",
    textColor: "#111",
  },
  {
    name: "Priya Mehta",
    role: "Head of Product",
    initial: "P",
    color: "#3b82f6",
    textColor: "#fff",
  },
  {
    name: "Rohan Verma",
    role: "Lead Engineer",
    initial: "R",
    color: "#a855f7",
    textColor: "#fff",
  },
  {
    name: "Sneha Kapoor",
    role: "Design Director",
    initial: "S",
    color: "#ef4444",
    textColor: "#fff",
  },
];

const AboutPage = () => {
  let navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#111] px-12 py-20 mt-5 w-5/6 mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="w-17 h-17 bg-[#c8f135] rounded-3xl flex items-center justify-center mb-5">
          <Zap size={30} color="#111" fill="black"/>
        </div>
        <h1 className="text-5xl font-semibold text-white mb-3 mt-3 tracking-tight">
          About <span className="text-[#c8f135]">SkyMart</span>
        </h1>
        <p className="text-lg text-white/45 w-[55%] leading-7 mt-3">
          SkyMart is a next-generation e-commerce platform built to make online
          shopping fast, fair, and enjoyable — for everyone.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-3 mb-8 px-24 py-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-5 text-center w-[95%]"
          >
            <div className="text-[#c8f135] flex justify-center mb-2.5">
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
            <p className="text-xs text-white/45">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Our Story */}
      <div className="bg-[#1a1a1a] border border-white rounded-2xl p-8 w-[85%] mx-auto">
        <h2 className="text-xl font-bold text-white mb-4">Our Story</h2>
        <p className="text-sm text-white/55 leading-7 mb-3.5">
          SkyMart started in 2022 as a small side project — two engineers tired
          of bloated, slow e-commerce experiences. We asked ourselves: what if
          shopping online was actually{" "}
          <em className="text-white/75">enjoyable</em>?
        </p>
        <p className="text-sm text-white/55 leading-7 mb-3.5">
          Three years later, SkyMart serves over 50,000 customers across the
          country. We stock electronics, fashion, jewelry, and everyday
          essentials — all at prices that don't require a second mortgage.
        </p>
        <p className="text-sm text-white/55 leading-7">
          We're still the same team at heart: obsessed with speed, transparency,
          and making you feel good about every purchase you make here.
        </p>
      </div>

      {/* Values Grid */}
      <h1 className="mt-14 text-center text-3xl font-semibold tracking-tight">
        What We Stand For
      </h1>
      <div className="grid grid-cols-2 gap-3 mt-10 w-[85%] mx-auto">
        {values.map((v, i) => (
          <div
            key={i}
            className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 flex items-start gap-4"
          >
            <div className="w-11 h-11 bg-[#1f2a14] rounded-xl flex items-center justify-center shrink-0 text-[#c8f135]">
              {v.icon}
            </div>
            <div>
              <p className="text-white font-semibold text-base mb-1">
                {v.title}
              </p>
              <p className="text-sm text-white/45 leading-6">{v.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Meet the Team */}
      <div className="mt-14">
        <h2 className="text-3xl font-semibold tracking-tight text-white text-center mb-6">
          Meet the Team
        </h2>
        <div className="grid grid-cols-4 gap-3 w-[85%] mx-auto">
          {team.map((member, i) => (
            <div
              key={i}
              className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold mb-4"
                style={{
                  backgroundColor: member.color,
                  color: member.textColor,
                }}
              >
                {member.initial}
              </div>
              <p className="text-white font-semibold text-sm">{member.name}</p>
              <p className="text-xs text-white/45 mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl mt-10 py-12 flex flex-col items-center text-center gap-3 w-[85%] mx-auto">
        <h2 className="text-2xl font-bold text-white">Ready to shop?</h2>
        <p className="text-sm text-white/45">
          Explore thousands of products at unbeatable prices.
        </p>
        <Button
          onClick={() => navigate("/dashboard/shop")}
          className="rounded-xl"
        >
          Browse Products <span className="text-lg">→</span>
        </Button>
      </div>
    </div>
  );
};

export default AboutPage;
