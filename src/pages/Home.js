import React from "react";
import CategoryList from "../components/CategoryList";
import BannerProduct from "../components/BannerProduct";
import HorizontalCardProduct from "../components/HorizontalCardProduct";
import VerticalCardProduct from "../components/VerticalCardProduct";
import AboutSection from "../components/AboutSection";
import combos from "../store/combos";
import coconutBowls from "../store/coconutBowlsData";
import CandleGuidePage from "../pages/CandleGuidePage";
import ServiceHighlights from "./ServiceHighlights";
import BrandStorySection from "./BrandStorySection";
const Home = () => {
  return (
    <div>
      {/* <CategoryList   /> */}
      <BannerProduct />

      <HorizontalCardProduct category={"airpodes"} heading={"Sản phẩm chính"} />
      <AboutSection />
      <VerticalCardProduct
        data={combos}
        category={"combo"}
        heading={"Combo 4 mẫu nến & hoa"}
      />

      <VerticalCardProduct
        data={coconutBowls}
        category={"coconutBowl"}
        heading={"Bộ sưu tập gáo dừa"}
      />
      <BrandStorySection />
      <ServiceHighlights />
    </div>
  );
};

export default Home;
