import "./App.css";
// App.jsx
import React from "react";
import { motion } from "framer-motion";
import mainc from "../src/images/mainc.png";
import coffee1 from "./images/coffee1.png";
import coldbrew from "./images/coldbrew.png";
import doughnut from "./images/doughnut.png";
import doughnut1 from "./images/doughnut1.png";
import hotcoffee from "./images/hotcoffee.png";
import latte from "./images/latte.png";

import laptop from "../src/images/laptop.png";
import iphone from "./images/iphone.png";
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
    image: latte,
  },
  {
    title: "Hot Coffee",
    image: hotcoffee,
  },
  {
    title: "Cold Brew",
    image: coldbrew,
  },
  {
    title: "Donuts",
    image: doughnut, // or doughnut1 depending on which one you want to use
  },
  {
    title: "Breakfast",
    image: doughnut1,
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
            <span className="text-[#ff7a00] ">DUNK</span>
            <span className="text-[#ff2d96] ">IN'</span>
          </h1>

          <div
            className="hidden md:flex gap-8 font-medium
  bg-clip-text font-bold"
          >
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
      <section className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 overflow-hidden">
        <div className="relative w-full flex flex-col items-center justify-center">
          {/* 1. HUGE BACKGROUND TEXT LAYER */}
          {/* This container spreads across the full width. On desktop, flex-row + justify-between separates the phrase to frame the cup */}
          <div className="w-full font-black uppercase tracking-tighter leading-[0.85] text-black select-none pointer-events-none z-10 flex flex-col md:flex-row justify-between items-center text-[3rem] sm:text-[5.5rem] md:text-[6.5rem] lg:text-[8rem]">
            {/* Left Text Block */}
            <div className="text-center md:text-left flex flex-col">
              <span>Daily</span>
              <span>Ritual.</span>
            </div>

            {/* Right Text Block (Fixed the spelling of "Elevated") */}
            <div className="text-center md:text-right flex text-gray-200 flex-col mt-2 md:mt-0">
              <span>Your Coffee,</span>
              <span>Elevated.</span>
            </div>
          </div>

          {/* 2. SPINNING CUP (Perfectly centered on top of the text gap) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
            <motion.img
              src={mainc}
              alt="coffee"
              animate={{
                y: [0, -12, 0],
                rotate: [0, 4, -4, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              // Boosted the scale slightly to mimic the prominent display cup from your mockup
              className="w-48 h-[360px] md:w-64 md:h-[460px] object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.15)]"
            />
          </div>
        </div>

        {/* 3. CONTENT AREA (Typewriter, Subtext, Button stacked below) */}
        <div className="relative z-30 max-w-xl mx-auto text-center px-6 mt-12 flex flex-col items-center"></div>

        <div className="text-2xl md:text-3xl font-bold text-gray-800">
          <Typewriter
            words={["Fuel Your Coffee.", "Start Your Day.", "Coffee Elevated."]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={40}
            delaySpeed={2000}
          />
        </div>
        {/* <button className="mt-8 text-[#ff7a00] bg-white shadow-xl px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 btn-glow">
      Order Now
    </button> */}
      </section>

      {/* FAVORITES */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-bold text-[#ff2d96]">
            Dunkin' Favorites
          </h2>

          <button className="text-[#ff2d96] font-semibold">View All →</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-5 shadow-lg border border-grey-200"
            >
              <div className="h-44 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-40 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
                />
              </div>

              <h3 className="font-bold text-xl mt-4">{item.title}</h3>

              <button className="mt-5 w-full bg-white py-3 rounded-full text-[#ff2d96] font-semibold shadow-[0_15px_20px_rgba(255,45,150,0.12)] border border-[#ff2d96]/10">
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
                src={laptop}
                alt="laptop"
                className="w-72 h-80 rotate-[-12deg]"
              />

              <motion.img
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                src={iphone}
                alt="phone"
                className="w-44 h-56 rotate-[10deg]"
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
                {/* Apple App Store */}
                <a
                  href="#"
                  className="store-badge"
                  aria-label="Download on the App Store"
                >
                  <span className="store-badge__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 64 64"
                      width="22"
                      height="22"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M40.6 17.2c-1.1 1.3-2.7 2.3-4.4 2.2-0.1-1.7.6-3.4 1.7-4.7 1-1.2 2.9-2.2 4.5-2.1 0.2 1.7-.6 3.4-1.8 4.6Z"
                        fill="#111"
                      />
                      <path
                        d="M46.7 44.3c-1 2.3-2.1 4.3-3.8 5.7-1.5 1.3-3.1 2.3-5.2 2.3-2 0-2.6-.7-5-.7-2.4 0-3.2.7-5.1.7-2 0-3.8-1.1-5.3-2.4-2.7-2.4-4.7-6.6-4.7-10.6 0-3.3 1.2-6 3.5-7.8 1.8-1.4 3.8-2 6-1.9 1.7.1 3.4 1 4.4 1 1.1 0 3-.9 5-.9 2.3 0 4.3.9 5.8 2.3-3.8 2.2-3.1 7.9.9 9Z"
                        fill="#111"
                      />
                    </svg>
                  </span>
                  <span className="store-badge__text">
                    <span className="store-badge__top">Download on the</span>
                    <span className="store-badge__bottom">App Store</span>
                  </span>
                </a>

                {/* Google Play */}
                <a
                  href="#"
                  className="store-badge"
                  aria-label="Get it on Google Play"
                >
                  <span className="store-badge__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 64 64"
                      width="22"
                      height="22"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M26.4 18.2c-1.6 1-1.3 1.8-.9 2.1l23 13.3c.7.4 1.1.8 1.1 1.4s-.4 1.1-1.1 1.4l-23 13.3c-.4.3-.7 1 .9 2.1l5.2 3c1.1.6 2.1.6 3.3 0l21.1-12.2c1.1-.6 2.1-1.8 2.1-3.7s-1-3.1-2.1-3.7L34.9 15.2c-1.1-.6-2.1-.6-3.3 0l-5.2 3Z"
                        fill="#111"
                      />
                      <path
                        d="M23.3 20.1 34 26.2c.4.2.4.7 0 1L23.3 33.3c-.3.2-.7.1-.9-.2L21 31.1c-.2-.4-.2-.9 0-1.3l1.4-2c.2-.3.6-.4.9-.2Z"
                        fill="#111"
                      />
                      <path
                        d="M18 17.2c-.6-.3-1.3.2-1.3.9v28.9c0 .7.7 1.2 1.3.9l5.1-2.9c.3-.2.4-.5.2-.8l-4.7-7.4c-.4-.7-.4-1.5 0-2.2l4.7-7.4c.2-.3.1-.6-.2-.8L18 17.2Z"
                        fill="#111"
                      />
                    </svg>
                  </span>
                  <span className="store-badge__text">
                    <span className="store-badge__top">Get it on</span>
                    <span className="store-badge__bottom">Google Play</span>
                  </span>
                </a>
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
