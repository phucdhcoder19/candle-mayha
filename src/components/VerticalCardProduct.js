import React from "react";
import StarRating from "../helpers/StarRating";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
// format VND
const formatVND = (price) => price.toLocaleString("vi-VN") + "₫";

const VerticalCardCombo = ({ heading, data, category }) => {
  const navigate = useNavigate();
  const handleClick = (id) => {
    navigate(`product/${category}/` + id);
  };
  return (
    <div className="container mx-auto px-4">
      <h2 className="text-4xl py-4 text-brand-green font-bold-lg text-center mb-6">
        {heading}
      </h2>

      {/* GRID 4 CỘT */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((combo) => (
          <div
            key={combo.id}
            className="bg-white rounded  hover:shadow-xl transition group"
          >
            {/* IMAGE */}
            <div className="bg-white h-56 flex items-center justify-center overflow-hidden">
              <img
                src={combo.image}
                alt={combo.name}
                className="h-full object-cover group-hover:scale-105 transition"
              />
            </div>

            {/* INFO */}
            <div className="py-4 px-8">
              <h3 className="text-sm font-medium line-clamp-2 text-brand-green">
                {combo.name}
              </h3>

              {/* <p className="text-xs text-gray-500 line-clamp-2">
                {combo.description}
              </p> */}
              <StarRating rating={5} />
              <div className="flex items-center gap-2  justify-between">
                <span className="text-red-600 font-semibold">
                  {formatVND(combo.salePrice)}
                </span>

                <button
                  className="p-2 rounded-full bg-black hover:bg-brand-green transition group"
                  title="Thêm vào giỏ hàng"
                  onClick={() => handleClick(combo.id)}
                >
                  <ShoppingCart
                    size={18}
                    className="text-white group-hover:text-[#e9dabe]"
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VerticalCardCombo;
