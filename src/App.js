import logo from "./logo.svg";
import "./App.css";
// App.jsx
import React from "react";
import { motion } from "framer-motion";
import mainc from "../src/images/mainc.png";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaCoffee,
  FaHeart,
} from "react-icons/fa";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { GiCoffeeCup } from "react-icons/gi";
import { Typewriter } from "react-simple-typewriter";

const products = [
  {
    title: "Iced Latte",
    image: "/placeholder-drink-1.png",
  },
  {
    title: "Hot Coffee",
    image: "/placeholder-drink-2.png",
  },
  {
    title: "Cold Brew",
    image: "/placeholder-drink-3.png",
  },
  {
    title: "Donuts",
    image: "/placeholder-donut.png",
  },
  {
    title: "Breakfast",
    image: "/placeholder-breakfast.png",
  },
];

const features = [
  {
    icon: <FaCoffee />,
    title: "100% Arabica Coffee",
    text: "Premium quality in every cup",
  },
  {
    icon: <GiCoffeeCup />,
    title: "Freshly Made Everyday",
    text: "Brewed and baked fresh for you",
  },
  {
    icon: <FaHeart />,
    title: "Made With Love",
    text: "Crafted with care",
  },
  {
    icon: <MdOutlineDeliveryDining />,
    title: "Loved Worldwide",
    text: "Millions of happy fans",
  },
];

export default function App() {
  return (
    <div className="bg-[#f8f8f8] text-black overflow-hidden min-h-screen">
      {/* NAVBAR */}
      <nav className="w-full flex justify-center pt-6 px-6">
        <div className="bg-white/80 backdrop-blur-xl shadow-xl rounded-full px-8 py-4 flex items-center justify-between w-full navbar-glow">
          <h1 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#ff7a00] via-[#ff7a00] to-[#ff2d96] drop-shadow-[0_12px_30px_rgba(255,45,150,0.28)]">
            <span className="text-[#ff7a00] ">
              DUNK
            </span>
            <span className="text-[#ff2d96] ">
              IN'
            </span>
          </h1>

          <div className="hidden md:flex gap-8 font-medium
  bg-gradient-to-r
  from-[#890045]
  via-[#ff2d96]
  to-[#ff79bc]
  bg-clip-text
  text-transparent">
            <a
              href="#"
              className="transition duration-300 hover:text-gray-900 hover:drop-shadow-[0_0_14px_rgba(255,45,150,0.35)]"
            >
              Menu
            </a>
            <a
              href="#"
              className="transition duration-300 hover:text-gray-900 hover:drop-shadow-[0_0_14px_rgba(255,122,0,0.35)]"
            >
              Rewards
            </a>
            <a
              href="#"
              className="transition duration-300 hover:text-gray-900 hover:drop-shadow-[0_0_14px_rgba(255,45,150,0.35)]"
            >
              Locations
            </a>
            <a
              href="#"
              className="transition duration-300 hover:text-gray-900 hover:drop-shadow-[0_0_14px_rgba(255,122,0,0.35)]"
            >
              Contact
            </a>
            <a
              href="#"
              className="transition duration-300 hover:text-gray-900 hover:drop-shadow-[0_0_14px_rgba(255,45,150,0.35)]"
            >
              Account
            </a>
          </div>

          <button className="bg-gradient-to-r from-[#ff7a00] to-[#ff2d96] text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 duration-300 btn-glow">
            Order Now
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* LEFT */}
          <div className="relative z-10">
            <h1 className="text-[4rem] md:text-[6rem] leading-[0.9] font-black uppercase">
              Daily
              <br />
              Ritual.
            </h1>

            <div className="text-3xl md:text-5xl font-bold mt-6 text-gray-800">
              <Typewriter
                words={[
                  "Fuel Your Coffee.",
                  "Start Your Day.",
                  "Coffee Elevated.",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={40}
                delaySpeed={2000}
              />
            </div>

            <p className="mt-6 text-gray-600 text-lg max-w-md">
              Freshly brewed, always ready. Start your day with a smile and
              premium coffee crafted for every moment.
            </p>

            <button className="mt-10 text-[#ff7a00] bg-white shadow-2xl px-8 py-4 rounded-full  font-semibold hover:scale-105 transition duration-300 btn-glow">
              Order Now
            </button>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center items-center">
            {/* BACK TEXT */}
            <div className="absolute text-[6rem] md:text-[8rem] font-black text-black/5 uppercase leading-none select-none">
              Your Coffee, Elavated.
            </div>

            {/* SPINNING CUP */}
            <motion.img
              src={mainc}
              alt="coffee"
              animate={{
                y: [0, -15, 0], // Smooth floating up and down
                rotate: [0, 4, -4, 0], // Gentle side-to-side rocking
              }}
              transition={{
                duration: 6, // Sightly faster cycle so it feels alive
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-40 h-72 drop-shadow-2xl relative z-10"
            />
          </div>
        </div>
      </section>

      {/* FAVORITES */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-bold">Dunkin' Favorites</h2>

          <button className="text-[#ff2d96] font-semibold">View All →</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100"
            >
              <div className="h-44 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-40 object-contain"
                />
              </div>

              <h3 className="font-bold text-xl mt-4">{item.title}</h3>

              <button className="mt-5 w-full bg-gradient-to-r from-[#ffd6ea] to-[#ffe8d6] py-3 rounded-full text-[#ff2d96] font-semibold">
                Order Now
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-white rounded-[2rem] shadow-lg grid md:grid-cols-4 gap-8 p-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="flex gap-4"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#ff7a00] to-[#ff2d96] text-white flex items-center justify-center text-xl">
                {feature.icon}
              </div>

              <div>
                <h4 className="font-bold">{feature.title}</h4>
                <p className="text-gray-500 text-sm mt-1">{feature.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* APP SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="rounded-[2.5rem] overflow-hidden bg-gradient-to-r from-[#ff2d96] via-[#ff4f5e] to-[#ff7a00] p-10 lg:p-16 relative">
          <div className="grid lg:grid-cols-2 items-center gap-10">
            {/* LEFT IMAGES */}
            <div className="flex items-end justify-center gap-6">
              <motion.img
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                src="/placeholder-phone-1.png"
                alt="phone"
                className="w-48 rotate-[-12deg]"
              />

              <motion.img
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                src="/placeholder-phone-2.png"
                alt="phone"
                className="w-48 rotate-[10deg]"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="text-white">
              <p className="uppercase tracking-[0.4em] mb-4 text-sm">
                Dunkin' App
              </p>

              <h2 className="text-5xl font-black leading-tight">
                Order ahead.
                <br />
                Earn rewards.
              </h2>

              <p className="mt-6 text-white/80 max-w-lg">
                Download the app for easy ordering, exclusive offers and fast
                rewards.
              </p>

              <div className="flex gap-4 mt-8 flex-wrap">
                <img
                  src="/placeholder-appstore.png"
                  alt="appstore"
                  className="h-14"
                />

                <img
                  src="/placeholder-googleplay.png"
                  alt="googleplay"
                  className="h-14"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-5 items-center justify-between">
          <h2 className="font-semibold text-gray-700">Dunkin' </h2>

          <div className="flex gap-5 text-xl">
            <a
              href="#"
              className="hover:text-[#ff2d96] transition duration-300"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="hover:text-[#ff2d96] transition duration-300"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="hover:text-[#ff2d96] transition duration-300"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="hover:text-[#ff2d96] transition duration-300"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
