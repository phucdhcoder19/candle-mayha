const Footer = () => {
  return (
    <footer className="bg-brand-green text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="text-2xl font-serif">Mây Hạ</h2>
          <p className="text-white/90 leading-relaxed">
            Nến thơm thiên nhiên. <br />
            Gửi thiên nhiên, giữ an yên.
          </p>
        </div>

        {/* Collections */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Bộ sưu tập nổi bật</h3>
          <ul className="space-y-2 text-white/90">
            <li>
              <a
                href="/collections/candles"
                className="hover:text-white transition"
              >
                Nến Thơm 9 Mùi
              </a>
            </li>
            <li>
              <a
                href="/collections/combo"
                className="hover:text-white transition"
              >
                Combo Nến & Hoa
              </a>
            </li>
            <li>
              <a
                href="/collections/coconut"
                className="hover:text-white transition"
              >
                Gáo Dừa
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Thông tin liên hệ</h3>
          <p className="text-white/90 leading-relaxed">
            Địa chỉ: 19 Thạnh Lộc, Quận 12, TP. HCM <br />
            Email: contact@mayha.vn
          </p>

          {/* Social */}
          <div className="flex gap-4 mt-4">
            {[
              // Facebook
              "M22 12a10 10 0 10-11.6 9.9v-7H8v-3h2.4V9.6c0-2.4 1.4-3.7 3.6-3.7 1 0 2 .2 2 .2v2.3h-1.1c-1.1 0-1.4.7-1.4 1.4V12H16l-.4 3h-2.5v7A10 10 0 0022 12z",
              // Instagram
              "M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-.9a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2z",
              // TikTok
              "M16.7 5.4c1 1.1 2.3 1.8 3.8 1.9v3.2c-1.6 0-3-.5-4.3-1.3v5.8a5.6 5.6 0 11-5.6-5.6c.3 0 .6 0 .9.1v3.3a2.4 2.4 0 102.4 2.4V2h2.8c0 1.3.4 2.5 1.2 3.4z",
            ].map((d, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d={d} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/20 py-6 text-center text-white/80 text-sm">
        © {new Date().getFullYear()} Mây Hạ. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
