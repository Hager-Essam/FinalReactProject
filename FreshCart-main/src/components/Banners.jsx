import React from "react";
import img1 from "../assets/grocery-banner1.png";
import img2 from '../assets/grocery-banner-2.jpg'
function Banners() {
  return (
    <section className="container mx-auto px-4 py-5 mt-20">
      <div className="grid grid-cols-12 gap-10 px-3 md:px-20">
        <div className="col-span-12 md:col-span-12 lg:col-span-6  relative flex items-center justify-start md:gap-0 min-h-[200px] md:min-h-[250px]">
          <img src={img1} className="absolute " />
          <div className="relative px-6">
            <p className="text-2xl font-bold text-[#001E2B] font-main">
              Fruits & Vegetables
            </p>
            <p className="font-main">
              Get Upto <span className="font-bold">30%</span> Off
            </p>
            <button className="btn btn-sm lg:btn-md text-white bg-[#001E2B] mt-5 rounded-2xl">
              Shop Now
            </button>
          </div>
        </div>
        <div className="col-span-12 md:col-span-12 lg:col-span-6 relative flex items-center justify-start mt-5 md:mt-10 lg:mt-0">
          <img src={img2} className="absolute " />
          <div className="relative px-6">
            <p className="text-2xl font-bold text-[#001E2B] font-main">
             Freshly Baked Buns
            </p>
            <p className="font-main">
              Get Upto <span className="font-bold">25%</span> Off
            </p>
            <button className="btn btn-sm lg:btn-md text-white bg-[#001E2B] mt-5 rounded-2xl">
              Shop Now
            </button>
          </div>
        </div> 
      
      </div>
    </section>
  );
}

export default Banners;
