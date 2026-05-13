import React from "react";
import Slider from "react-slick";
import slide1 from "../assets/slide-1.jpg";
import slide2 from "../assets/slider-2.jpg";

function Hero() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
  };

  return (
    <section className="container mx-auto px-4 py-5">
      <div className="grid grid-cols-12 gap-10 px-3 md:px-20">
        <div className="col-span-12">
          <Slider {...settings}>
            <div className="relative outline-none">
              <img
                src={slide1}
                className="w-full object-cover rounded-box shadow-lg h-[300px] lg:h-[500px]"
                alt="slide1"
              />
              <div className="absolute inset-0 flex flex-col items-start justify-center ps-12">
                <div className="bg-amber-400 rounded-xl p-1 font-bold hidden lg:block">
                  Opening sale Discount 50%
                </div>
                <div className="w-100 mt-5">
                  <p
                    className="text-sm lg:text-5xl font-bold font-main text-[#001E2B]"
                    style={{ lineHeight: "1.5" }}
                  >
                    SuperMarket For Fresh Grocery
                  </p>
                </div>
                <div className="hidden lg:block mt-2">
                  <p>Introduced a new model for online grocery shopping.</p>
                </div>
                <button className="btn btn-sm lg:btn-md text-white bg-[#001E2B] mt-5">
                  Shop Now
                </button>
              </div>
            </div>

            <div className="relative outline-none">
              <img
                src={slide2}
                className="w-full object-cover rounded-box shadow-lg h-[300px] lg:h-[500px]"
                alt="slide2"
              />
              <div className="absolute inset-0 flex flex-col items-start justify-center ps-12">
                <div className="bg-amber-400 rounded-xl p-1 font-bold hidden lg:block">
                  Free shipping over $100
                </div>
                <div className="mt-5">
                  <p className="text-sm lg:text-5xl font-bold font-main text-[#001E2B] leading-normal">
                    Free Shipping on <br />
                    orders over <span className="text-green-600">$100</span>
                  </p>
                </div>
                <div className="hidden lg:block mt-2">
                  <p>Introduced a new model for online grocery shopping.</p>
                </div>
                <button className="btn btn-sm lg:btn-md text-white bg-[#001E2B] mt-5">
                  Shop Now
                </button>
              </div>
            </div>
          </Slider>
        </div>
      </div>
    </section>
  );
}

export default Hero;
