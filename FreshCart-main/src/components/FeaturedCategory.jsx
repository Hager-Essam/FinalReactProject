import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import { MdNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";

function FeaturedCategory() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  const [category, setCategory] = useState([]);
  const [loading, isLoading] = useState(true);
  const sliderRef = useRef(null);
  useEffect(() => {
    async function getCategories() {
      try {
        const { data } = await axios.get(
          "https://www.themealdb.com/api/json/v1/1/categories.php",
        );
        setCategory(data.categories);
        isLoading(false);
      } catch (error) {
        console.error(" ERROR:", error);
        isLoading(false);
      }
    }
    getCategories();
  }, []);
  return (
    <section className="container mx-auto px-4 py-5">
      <div className="grid grid-cols-12 gap-10 px-3 md:px-20">
        <div className="col-span-12">
          <div className="flex items-center justify-between">
            <p className="text-2xl md:text-3xl font-bold font-main">
              Featured Categories
            </p>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5   md:w-8 md:h-8 rounded-full bg-gray-200 cursor-pointer flex items-center text-gray-500">
                <GrFormPrevious className="text-3xl text-bold" />
              </div>
              <div className="w-5 h-5   md:w-8 md:h-8 rounded-full bg-gray-200 cursor-pointer flex items-center text-gray-500">
                <MdNavigateNext className="text-4xl" />
              </div>
            </div>
          </div>
          <Slider ref={sliderRef} {...settings}>
            {category.map((item) => (
              <div key={item.idCategory} className="px-2 outline-none mt-4">
                <div className="card bg-base-100 shadow-sm border border-gray-100 hover:border-green-600">
                  <figure>
                    <img src={item.strCategoryThumb} alt={item.strCategory} />
                  </figure>
                  <div className="card-body p-4 text-center">
                    <h2 className="text-sm font-bold">{item.strCategory}</h2>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}

export default FeaturedCategory;
