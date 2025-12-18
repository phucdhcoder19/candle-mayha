import { Headphones, Package, CreditCard, RotateCcw } from "lucide-react";

const services = [
  {
    id: 1,
    icon: Headphones,
    title: "Hỗ trợ 24/7",
    description: "Hotline hỗ trợ 0939.98.92.98",
  },
  {
    id: 2,
    icon: Package,
    title: "Giao hàng toàn quốc",
    description: "Thời gian giao hàng nhanh chóng, từ 3 - 5 ngày làm việc",
  },
  {
    id: 3,
    icon: CreditCard,
    title: "Thanh toán đa dạng",
    description: "Chấp nhận thanh toán COD, Momo, Banking, Fundiin",
  },
  {
    id: 4,
    icon: RotateCcw,
    title: "Đổi trả hàng dễ dàng",
    description:
      "Bảo hành lỗi người dùng vĩnh viễn. Bảo hành lỗi nhà sản xuất trong vòng 7 ngày",
  },
];

const ServiceHighlights = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="space-y-4">
                {/* Icon */}
                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-gray-100">
                  <Icon className="w-6 h-6 text-black" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-medium text-black">{item.title}</h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceHighlights;
