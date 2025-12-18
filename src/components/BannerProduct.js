import React, { useEffect, useState } from "react";
import image1 from "../assest/banner/banner.png";
import image2 from "../assest/banner/banner2.png";
import image3 from "../assest/banner/img3.jpg";
import image4 from "../assest/banner/img4.jpg";
import image5 from "../assest/banner/img5.webp";

import image1Mobile from "../assest/banner/img1_mobile.jpg";
import image2Mobile from "../assest/banner/img2_mobile.webp";
import image3Mobile from "../assest/banner/img3_mobile.jpg";
import image4Mobile from "../assest/banner/img4_mobile.jpg";
import image5Mobile from "../assest/banner/img5_mobile.png";

import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";

const BannerProduct = () => {
  const [currentImage, setCurrentImage] = useState(0);

  const desktopImages = [image1, image2];

  const mobileImages = [
    image1Mobile,
    image2Mobile,
    image3Mobile,
    image4Mobile,
    image5Mobile,
  ];

  const nextImage = () => {
    if (desktopImages.length - 1 > currentImage) {
      setCurrentImage((preve) => preve + 1);
    }
  };

  const preveImage = () => {
    if (currentImage != 0) {
      setCurrentImage((preve) => preve - 1);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (desktopImages.length - 1 > currentImage) {
        nextImage();
      } else {
        setCurrentImage(0);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [currentImage]);

  return (
    <div className="container mx-auto  rounded bg-white mt-10">
      <div className="w-full relative overflow-hidden">
        {/* Prev / Next */}
        <div className="absolute z-10 h-full w-full md:flex items-center hidden">
          <div className="flex justify-between w-full text-2xl px-4">
            <button
              onClick={preveImage}
              className="bg-white shadow-md rounded-full p-1"
            >
              <FaAngleLeft />
            </button>
            <button
              onClick={nextImage}
              className="bg-white shadow-md rounded-full p-1"
            >
              <FaAngleRight />
            </button>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex w-full overflow-hidden">
          {desktopImages.map((imageURl) => (
            <div
              key={imageURl}
              className="min-w-full transition-all"
              style={{ transform: `translateX(-${currentImage * 100}%)` }}
            >
              <img src={imageURl} className="w-full h-auto object-cover" />
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="flex md:hidden w-full overflow-hidden">
          {mobileImages.map((imageURl) => (
            <div
              key={imageURl}
              className="min-w-full transition-all"
              style={{ transform: `translateX(-${currentImage * 100}%)` }}
            >
              <img src={imageURl} className="w-full h-auto object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BannerProduct;
