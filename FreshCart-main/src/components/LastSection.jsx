import React from "react";
import img1 from "../assets/clock.svg";
import img2 from "../assets/gift.svg";
import img3 from "../assets/package.svg";
import img4 from "../assets/refresh-cw.svg";

function LastSection() {
  const serviceCards = [
    {
      id: 1,
      icon: img1,
      title: "10 minute grocery now",
      description:
        "Get your order delivered to your doorstep at the earliest from FreshCart pickup stores near you.",
    },
    {
      id: 2,
      icon: img2,
      title: "Best Prices & Offers",
      description:
        "Cheaper prices than your local supermarket, great cashback offers to top it off.",
    },
    {
      id: 3,
      icon: img3,
      title: "Wide Assortment",
      description:
        "Choose from 5000+ products across food, personal care, household, and other categories.",
    },
    {
      id: 4,
      icon: img4,
      title: "Easy Returns",
      description:
        "Not satisfied with a product? Return it at the doorstep & get a refund within hours.",
    },
  ];
  return (
    <section className="container mx-auto px-4 py-5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-3 md:px-20">
        {serviceCards.map((card) => (
          <div key={card.id} className="">
            <div>
              <img src={card.icon} className="w-10 h-10 object-contain" />
            </div>
            <h3 className="text-lg font-bold text-[#001E2B] font-main leading-tight mt-5">
              {card.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mt-3">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LastSection;
