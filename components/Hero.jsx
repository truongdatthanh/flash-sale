"use client";
import { assetPrefix } from "@/next.config.ts";
import { useEffect } from "react";
const Hero = () => {
  useEffect(() => {

    import("wow.js").then((WOW) => {
      const wow = new WOW.default({ live: false });
      wow.init();
    });
  }, []);
  return (
    <section className="home-slider-o swiper">
      <div className="home-slider swiper-wrapper">
        <div className="swiper-slide">
          <div className="img-slide">
            <video src={assetPrefix + "/skin/theme/video-cold.mp4"} muted autoPlay loop></video>
          </div>
          <div className="container absolute d-flex text-center">
            <div className="text-slider text-center">
              <div className="tt tt-custom-bg">ĐẠI TIỆC SĂN SALE</div>
              <h1 className="tt-lg tt-md tt-border-gradient text-uppercase" data-title="BLACK FRIDAY 2025">
                BLACK FRIDAY 2025
              </h1>
              <div className="desc">
                Giảm giá Black Friday đến 99% - Sở hữu ngay Hosting chỉ với 3K/Tháng. Ưu đãi Black Friday Tháng 11/2025 cực lớn từ InterData.
                <br />
                Các gói dịch vụ Hosting – VPS – Cloud Server chất lượng cao với mức giảm giá chưa từng có.
              </div>
              <div className="group-btn">
                <a className="btn btn btn-danger button rounded-pill" href="#price" title="See Hot Deals">
                  <span>HOT DEALS</span>
                </a>
                <a className="btn btn-custom-white button rounded-pill" alt="" title=""
                  href="//www.facebook.com/interdata.com.vn" rel="nofollow">
                  <span>CẦN TƯ VẤN?</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;