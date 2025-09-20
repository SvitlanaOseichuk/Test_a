import logo from "../assets/logo.svg";
import bgup from "../assets/bgup.webp";
import maskgroup from "../assets/Maskgroup.png";
import { GoArrowRight } from "react-icons/go";
import { useState } from "react";

function Hero() {

const menuItems = ["Home", "About", "How it works", "Token design", "YARD flywheel"];
const [selectedItem, setSelectedItem] = useState(menuItems[0]);

  return (
    <>
      {/* Background img */}
     <img
        src={bgup}
        alt="background"
        className="absolute top-0 left-0 w-full h-full object-cover -translate-y-20"
        style={{ transform: "translateY(-10%)" }}
      />

      <div className="relative z-10 w-full flex items-center justify-between pt-4 pb-6 px-5 md:px-9 md:pt-6 md:pb-16 lg:px-20 2xl:px-64 2xl:pt-8 2xl:pb-20"> 
        {/* Logo */}
        <a
          href="#"
          className="flex flex-shrink-0 items-center font-semibold w-32 h-11 p-2 pr-1 gap-2 font-poppins text-base justify-center rounded-full text-gray-800/95"
        >
          <img src={logo} alt="logo" className="w-5 h-5" />
          Backyard
        </a>

        {/* Menu */}
        <ul className="hidden md:flex mx-auto justify-center text-center items-center font-poppins leading-[100%] bg-gray-100 border border-gray-200/50 rounded-full p-1 lg:gap-0.5">
          {menuItems.map((item) => (
            <li
              key={item}
              onClick={() => setSelectedItem(item)}
              className={`py-2 px-2.5 font-medium text-xs rounded-full text-center transition-colors duration-150 ease-in-out lg:text-sm lg:px-3 lg:py-2.5
                ${selectedItem === item
                    ? "bg-neutral-800 text-white"
                    : "text-neutral-400 hover:bg-neutral-700 hover:text-neutral-100 active:bg-neutral-800 active:text-neutral-600"
                }`}>
              {item}
            </li>
          ))}
        </ul>

        {/* Button */}
        <button className="hidden md:block flex-shrink-0 py-2.5 px-3.5 text-center font-medium font-poppins text-xs rounded-full leading-[100%] bg-neutral-800 text-gray-50 lg:hidden">
          Connect
        </button>

        {/* Hamburger menu mobile only */}
        <div className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200/95 bg-gray-100 group md:hidden">
          <div className="flex flex-col justify-between items-center w-4 h-3.5">
            <span className="block h-0.5 w-4 bg-gray-600 rounded"></span>
            <span className="block h-0.5 w-2.5 bg-gray-600 rounded"></span>
            <span className="block h-0.5 w-4 bg-gray-600 rounded"></span>
          </div>
        </div>
        </div>

      <section className="relative z-10 px-5 pb-16 md:px-12 md:pb-32 lg:px-20 lg:pb-40 2xl:px-64 2xl:pb-32">

        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-archivo font-semibold text-6xl text-pretty leading-[110% md:text-5xl md:pr-2 lg:text-7xl lg:pr-6 2xl:text-8xl 2xl:pr-0 ">
              The yield-backed <br className="hidden md:block" />
              stablecoin protocol <br className="hidden md:block" />
              boosting <br className="block md:hidden" />
              DeFi {" "}
              <span className="inline-flex align-middle">
                <img
                  src={maskgroup}
                  alt="maskgroup"
                  className="w-16 h-18 inline-block align-middle ml-3 mr-4 md:hidden"
                />
              </span>
              liquidity
            </h1>

            <p className="font-gilroy font-semibold text-lg text-pretty align-middle text-gray-800/55 pt-2 md:text-base md:pt-4 lg:text-xl 2xl:text-2xl">
              Keep your yield working for you — we keep your liquidity accessible
            </p>
          </div>

          <img
            src={maskgroup}
            alt="maskgroup"
            className="w-36 h-40 align-middle hidden md:flex lg:w-52 lg:h-56 2xl:w-64 2xl:h-72"
          />
       </div>


        <ul className="flex gap-3 pt-9 md:gap-5 lg:pt-16">
          <li>
            <a 
              href="#" 
              className=" text-gray-50 font-archivo font-semibold text-base rounded-[38px] tracking-[0.02em] flex items-center justify-center px-6 py-4 bg-neutral-800 backdrop-blur-sm hover:bg-neutral-700 hover:text-gray-300 active:bg-neutral-800 active:text-neutral-500  md:px-28">Join 
              Whitelist
            </a>
          </li>
          <li>
            <a 
              href="#" 
              className="text-gray-800 font-archivo font-semibold text-base flex items-center justify-center rounded-[38px] tracking-[0.02em] px-5 py-4 bg-gray-200 backdrop-blur-sm hover:bg-gray-50 hover:text-gray-800/75 active:bg-gray-300 md:px-16">
              <span className="flex items-center gap-2 md:hidden">Learn more <GoArrowRight /></span>
              <span className="hidden md:flex">Read Docs</span>
            </a>
          </li>
        </ul>

      </section>
    </>
  );
}

export default Hero;