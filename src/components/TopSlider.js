import React from "react";

const TopSlider = () => {
  return (
    <div className="w-full bg-brand-green text-white overflow-hidden h-9 flex items-center">
      <div className="whitespace-nowrap animate-slide flex gap-16 px-2">
        <span> Nến thơm thiên nhiên – An toàn cho sức khỏe</span>
        <span>Miễn phí gói quà cho đơn từ 499K</span>
        <span>Giao hàng toàn quốc – Nhận trong 2–3 ngày</span>
        <span>Sống xanh cùng chúng tôi</span>
      </div>
    </div>
  );
};

export default TopSlider;
