import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import TopSlider from "./TopSlider";
import { useNavigate } from "react-router-dom";
// Icons
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

const Header = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/");
  };
  return (
    <header className="relative w-full">
      {/* TOP SLIDER */}
      <TopSlider />

      {/* MAIN HEADER */}
      <div className="h-16 bg-white">
        <div className="container mx-auto h-full flex items-center justify-between px-4">
          {/* CENTER */}
          <nav className="hidden lg:flex items-center gap-8 font-poppins font-medium text-gray-700">
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src="/avt.png"
                alt="avatar"
                className="w-8 h-8 rounded-full object-cover"
                onClick={handleClick}
              />
            </div>

            <Link to="/about" className="hover:text-green-600">
              Thông tin
            </Link>
            <Link to="/collection" className="hover:text-green-600">
              Bộ sưu tập Nến thơm
            </Link>
            <Link to="/gifts" className="hover:text-green-600">
              Quà tặng
            </Link>
            <Link to="/contact" className="hover:text-green-600">
              Liên hệ
            </Link>
          </nav>

          {/* RIGHT */}
          <div className="flex items-center gap-5 text-xl text-gray-600">
            <FaFacebookF />
            <FaInstagram />
            <FaTiktok />
          </div>
        </div>
      </div>
      <div className="h-[40px] border-t border-b border-3xl border-black bg-white">
        <p className="text-center text-sm mt-2 text-brand-green">
          Nến thơm thiên nhiên - Mây Hạ
        </p>
      </div>
    </header>
  );
};

export default Header;
