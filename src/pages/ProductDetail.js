import React, { useState } from "react";
import { useParams } from "react-router-dom";
import candles from "../store/candles";
import coconutBowlsData from "../store/coconutBowlsData";
import combos from "../store/combos";
import {
  Truck,
  RefreshCcw,
  PhoneCall,
  Gift,
  Facebook,
  Link as LinkIcon,
  Minus,
  Plus,
} from "lucide-react";

// format VND
const formatVND = (price) => price.toLocaleString("vi-VN") + "₫";

const ProductDetail = () => {
  const { type, id } = useParams();
  const [qty, setQty] = useState(1);
  const [weight, setWeight] = useState("200g");
  const productMap = {
    candle: candles,
    coconutBowl: coconutBowlsData,
    combo: combos,
  };

  const productList = productMap[type];
  const product = productList?.find((p) => p.id === Number(id));
  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  return (
    <div className="bg-white py-10">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10">
        {/* LEFT - IMAGE */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg shadow"
          />

          {/* THUMBNAILS */}
        </div>

        {/* RIGHT - INFO */}
        <div className="space-y-8">
          <h1 className="text-3xl font-semibold text-brand-green">
            {product.name}
          </h1>

          {/* PRICE */}
          <p className="text-3xl font-bold text-brand-green">
            {formatVND(product.price)}
          </p>

          {/* WEIGHT */}
          <div>
            <p className="font-medium mb-2">Khối lượng:</p>
            <div className="flex gap-3">
              {["100g", "200g"].map((w) => (
                <button
                  key={w}
                  onClick={() => setWeight(w)}
                  className={`px-4 py-2 border rounded ${
                    weight === w ? "bg-green-800 text-white" : "bg-white"
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* QUANTITY */}
          <div>
            <p className="font-medium mb-2">Số lượng:</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="p-2 border rounded"
              >
                <Minus size={16} />
              </button>
              <span className="px-4">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="p-2 border rounded"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <Policy icon={RefreshCcw} text="Đổi trả miễn phí trong 7 ngày" />
            <Policy icon={Truck} text="Freeship đơn hàng từ 500K" />
            <Policy icon={PhoneCall} text="Hotline hỗ trợ trực tuyến 24/7" />
            <Policy icon={Gift} text="Tích điểm nhận quà Loyalty" />
          </div>
          {/* BUTTONS */}
          <div className="flex gap-4">
            <button className="flex-1 bg-brand-green text-white py-3 rounded hover:bg-green-800">
              THÊM VÀO GIỎ
            </button>
            <button className="flex-1 bg-[#8b6f55] text-white py-3 rounded hover:opacity-90">
              MUA NGAY
            </button>
          </div>

          {/* SHARE */}
          <div className="flex items-center gap-3">
            <span className="font-medium">Chia sẻ:</span>
            <Facebook className="cursor-pointer text-blue-600" />
            <LinkIcon className="cursor-pointer" />
          </div>

          {/* POLICIES */}
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="container px-8  mt-16 max-w-4xl">
        <h2 className="text-brand-green font-medium text-2xl">
          Hướng dẫn sử dụng
        </h2>
        <div className="mt-2 space-y-2 text-gray-700 leading-relaxed">
          <div>
            <h3 className="font-medium text-brand-green">1. Cắt bấc nến</h3>
            <p>
              Trước mỗi lần thắp, cắt bấc còn khoảng <b>0.5 – 0.7 cm</b> để ngọn
              lửa cháy ổn định, hạn chế khói đen và giúp nến cháy đều hơn.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-brand-green">
              2. Đặt nến đúng vị trí
            </h3>
            <p>
              Đặt nến trên bề mặt phẳng, chịu nhiệt tốt và tránh xa các vật dễ
              cháy để đảm bảo an toàn khi sử dụng.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-brand-green">3. Đốt nến lần đầu</h3>
            <p>
              Ở lần thắp đầu tiên, nên để nến cháy liên tục từ <b>1 – 2 giờ</b>{" "}
              để lớp sáp tan đều bề mặt, tránh hiện tượng lõm sáp ở giữa.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-brand-green">
              4. Thời gian đốt phù hợp
            </h3>
            <p>
              Không nên thắp nến quá <b>3 – 4 giờ mỗi lần</b> để tránh sáp quá
              nóng, gây nứt hoặc ảnh hưởng đến chất lượng nến.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-brand-green">5. Dập lửa an toàn</h3>
            <p>
              Sử dụng nắp đậy hoặc dụng cụ chuyên dụng để dập lửa.
              <b> Không thổi trực tiếp</b> hoặc đổ nước lên nến đang cháy.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-brand-green">6. Ngừng sử dụng</h3>
            <p>
              Ngừng thắp khi lượng sáp còn dưới <b>1 cm</b> để tránh nhiệt làm
              nứt hoặc vỡ cốc chứa nến.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Policy = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-3 text-green-900">
    <Icon size={22} />
    <span className="text-sm">{text}</span>
  </div>
);

export default ProductDetail;
