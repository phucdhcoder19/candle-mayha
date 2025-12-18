import { MapPin, Mail, Facebook, Instagram, Music, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-[#f8faf7] min-h-screen py-14 px-6">
      <div className="max-w-6xl mx-auto overflow-hidden">
        <div className="grid md:grid-cols-2 gap-6">
          {/* LEFT - INFO */}
          <div className="p-10">
            <h1 className="text-3xl font-semibold mb-8 text-brand-green">
              Liên hệ với chúng tôi
            </h1>

            <div className="space-y-6 text-gray-700">
              <div className="flex gap-4">
                <MapPin className="text-green-600" />
                <div>
                  <h3 className="font-medium">Địa chỉ</h3>
                  <p>19 Thạnh Lộc, Quận 12, TP. Hồ Chí Minh</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="text-green-600" />
                <div>
                  <h3 className="font-medium">Email</h3>
                  <a
                    href="mailto:contact@mayha.vn"
                    className="hover:text-green-600 transition"
                  >
                    contact@mayha.vn
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-3">Kết nối với Mây Hạ</h3>
                <div className="flex gap-4">
                  <Social icon={Facebook} />
                  <Social icon={Instagram} />
                  <Social icon={Music} />
                </div>
              </div>
            </div>

            <p className="mt-10 text-sm text-gray-400">
              Chúng tôi luôn sẵn sàng lắng nghe và đồng hành cùng bạn 🌿
            </p>
          </div>

          {/* RIGHT - FORM */}
          <div className="  p-8">
            <h2 className="text-2xl font-semibold mb-6 text-brand-green">
              Gửi thắc mắc cho Mây Hạ
            </h2>

            <form className="space-y-5">
              <div>
                <label className="block text-sm mb-1">Số điện thoại</label>
                <input
                  type="tel"
                  placeholder="0xxx xxx xxx"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Nội dung</label>
                <textarea
                  rows="4"
                  placeholder="Bạn cần Mây Hạ hỗ trợ điều gì?"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-brand-green text-white py-3 rounded-lg hover:bg-green-800 transition"
              >
                <Send size={18} />
                Gửi liên hệ
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

const Social = ({ icon: Icon }) => (
  <button className="p-3 rounded-full bg-gray-100 hover:bg-green-700 hover:text-white transition">
    <Icon size={20} />
  </button>
);
