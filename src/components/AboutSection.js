import React from "react";
import intro from "../assest/intro.png";
const AboutSection = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* IMAGE */}
        <div className="w-full">
          <img
            src={intro} // đổi đúng tên ẢNH.png của bạn
            alt="Mây Hạ – Nến thơm thiên nhiên"
            className="w-full aspect-[3/2] object-contain rounded-lg"
          />
        </div>

        {/* TEXT */}
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-brand-green">
            Mây Hạ – Nến thơm thiên nhiên
          </h2>

          <p className="italic text-slate-600">
            “Gửi thiên nhiên, giữ an yên.”
          </p>

          <p className="text-slate-700 leading-relaxed">
            Mây Hạ mang đến những ngọn nến thơm tinh tế, được làm từ
            <strong> sáp cọ 100% </strong>
            và <strong>tinh dầu thiên nhiên</strong>, an toàn cho sức khỏe và
            thân thiện với môi trường.
          </p>

          <p className="text-slate-700 leading-relaxed">
            Mỗi sản phẩm không chỉ là nến, mà còn là một trải nghiệm thư giãn,
            giúp không gian sống trở nên ấm áp, nhẹ nhàng và tràn đầy hương thơm
            tự nhiên.
          </p>

          {/* <p className="text-slate-700 leading-relaxed">
            Chúng tôi hướng đến phong cách sống xanh và tinh tế, với các bộ sưu
            tập nến, combo quà tặng và phụ kiện trang trí – để mỗi khoảnh khắc
            trong ngôi nhà bạn đều trở nên đặc biệt.
          </p> */}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
