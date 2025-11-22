"use client"
// import { useEffect } from 'react';
import 'animate.css';
// import WOW from 'wow.js';
import { assetPrefix} from "@/next.config.ts";
const Gift = () => {
  // useEffect(() => {
  //   const wow = new WOW();
  //   wow.init();
  // }, []);

  return (
    <>
    <section className="block-bg bg-gift">
        <div className="container">
          <div className="row gy-4 gy-xl-5 align-items-center">
            <div className="col-xl-5  wow fadeInDown">
              <div className="title-box">
                <div className="tt-ss tt-sm tt-border-gradient text-normal mb-3">
                  <h2 data-title="Quà tặng">Quà tặng</h2>
                </div>
              </div>
              <div className="desc text-white pe-lg-5 fs-17 mb-4">
                Nhận ngay plugin bản quyền khi đăng ký bất kỳ gói Hot Deal
                nào. Đặc biệt, khi mua những gói dịch vụ nào trên InterData~.vn
                có dung lượng 80GB trở lên, Quý khách sẽ được tặng thêm 50GB
                lưu trữ đám mây vĩnh viễn.
              </div>
            </div>
            <div className="col-xl-7">
              <div className="row list-features row-cols-1 row-cols-md-2">
                <div className="col  wow fadeInUp">
                  <div className="block">
                    <div className="icon">
                      <img src= {assetPrefix +"skin/icon/icon.png"} alt="" />
                    </div>
                    <div className="info">
                      <h3 className="tt">Rank Math Pro</h3>
                      <div className="desc">
                        Công cụ SEO toàn diện, giúp tối ưu hóa website dễ dàng.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col  wow fadeInUp">
                  <div className="block">
                    <div className="icon">
                      <img src={assetPrefix +"skin/icon/icon-1.png"} alt="" />
                    </div>
                    <div className="info">
                      <h3 className="tt">WP Rocket</h3>
                      <div className="desc">
                        Plugin tăng tốc độ tải trang, cải thiện hiệu suất website.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col  wow fadeInUp">
                  <div className="block">
                    <div className="icon">
                      <img src={assetPrefix +"skin/icon/icon-2.png"} alt="" />
                    </div>
                    <div className="info">
                      <h3 className="tt">Elementor Pro</h3>
                      <div className="desc">
                        Trình tạo trang kéo-thả tiện lợi cho thiết kế website chuyên nghiệp.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col  wow fadeInUp">
                  <div className="block">
                    <div className="icon">
                      <img src={assetPrefix +"skin/icon/icon-3.png"} alt="" />
                    </div>
                    <div className="info">
                      <h3 className="tt">All-In-One Security (AIOS)</h3>
                      <div className="desc">
                        Giải pháp bảo mật toàn diện, bảo vệ website khỏi các mối đe dọa.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </>
  );
};

export default Gift;