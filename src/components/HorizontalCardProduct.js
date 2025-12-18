import React, { useRef } from "react";
import {
  FaAngleLeft,
  FaAngleRight,
  FaEye,
  FaShoppingBag,
} from "react-icons/fa";
import candles from "../store/candles";
import { useNavigate } from "react-router-dom";
// DATA CANDLE

// FORMAT VND
const formatVND = (price) => price.toLocaleString("vi-VN") + "₫";

const HorizontalCardCandle = ({ heading }) => {
  const navigate = useNavigate();
  const scrollElement = useRef();

  const scrollRight = () => {
    scrollElement.current.scrollLeft += 320;
  };

  const scrollLeft = () => {
    scrollElement.current.scrollLeft -= 320;
  };
  const goToDetail = (id) => {
    navigate(`/product/candle/${id}`);
  };
  return (
    <div className="container mx-auto px-4 my-5 relative">
      <h2 className="text-4xl py-4 text-brand-green font-bold-lg text-center mt-4 mb-4">
        {heading}
      </h2>

      {/* BUTTON */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2 z-10 hidden md:block"
      >
        <FaAngleLeft />
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2 z-10 hidden md:block"
      >
        <FaAngleRight />
      </button>

      {/* LIST */}
      <div
        ref={scrollElement}
        className="flex gap-6 overflow-x-auto scrollbar-none scroll-smooth"
      >
        {candles.map((item) => (
          <div
            key={item.id}
            className="min-w-[200px] bg-white rounded shadow group"
          >
            {/* IMAGE */}
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-36 object-cover group-hover:scale-105 transition"
                onClick={() => goToDetail(item.id)}
              />

              {/* DISCOUNT */}
              <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                -{item.discount}%
              </span>

              {/* HOVER ICON */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                <button
                  className="bg-white p-3 rounded-full"
                  onClick={() => goToDetail(item.id)}
                >
                  <FaShoppingBag />
                </button>
              </div>
            </div>

            {/* INFO */}
            <div className="p-4">
              <h3 className="text-sm font-medium line-clamp-2 mb-2 text-brand-green">
                {item.name}
              </h3>

              <div className="flex items-center gap-2">
                <span className="text-red-600 font-semibold">
                  {formatVND(item.salePrice)}
                </span>
                <span className="text-gray-400 line-through text-sm">
                  {formatVND(item.price)}
                </span>
              </div>

              <p className="text-xs text-gray-500 mt-1">
                Trả sau {formatVND(item.salePrice / 2)} x2 kỳ Fundiin
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HorizontalCardCandle;
