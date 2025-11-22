

/* eslint-disable @next/next/no-img-element */
"use client";
import { assetPrefix} from "@/next.config.ts";

import Swiper from "swiper";
import { Navigation, Pagination } from 'swiper/modules';
import { useEffect } from "react";
import { FaAngleRight ,FaAngleLeft} from "react-icons/fa";
export default function Testimonial() {

  useEffect(() => {
    if (document.querySelector(".feedback__slider")) {
      new Swiper(".feedback__slider", {
        modules: [Navigation, Pagination], // Thêm modules
        slidesPerView: 1,
        spaceBetween: 24,
        speed: 350,
        loop: true,
        loopAdditionalSlides: 1,
        autoPlay: { 
          delay: 1500, 
          disableOnInteraction: false 
        },
        pagination: { 
          el: ".feedback__pagination", 
          clickable: true 
        },
        navigation: {
          nextEl: ".feedback__navigation .next",
          prevEl: ".feedback__navigation .previous",
        },
      });
    }
  }, []);
    return(
        <section className="block-bg bg-feedback">
        <div className="container">
          <div className="title-box mb-4 mb-xl-45 wow fadeIn text-center w-lg-75 mx-auto">
            <div className="tt tt-custom-bg mb-2">TESTIMONIALS</div>
            <h2 className="tt-md tt-border-gradient text-uppercase mb-0 text-shadow" data-title="CÂU CHUYỆN THÀNH CÔNG">
              CÂU CHUYỆN THÀNH CÔNG
            </h2>
          </div>
          <div className="feedback__wrapper wow zoomOutIn">
            <div className="feedback__slider swiper" >
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix+ "/skin/testimonial/le-minh-hung.jpg"} alt="Lê Hưng - SEO Việt"
                        title="Lê Hưng - SEO Việt" description="Lê Hưng - SEO Việt" slug="le-minh-hung-seo-viet" />
                    </div>
                    <div className="info">
                      <div className="author">Lê Hưng</div>
                      <div className="job">SEO Việt</div>
                      <div className="desc">
                        <p>
                          Sau 1 thời gian trải nghiệm và đã sử dụng dịch vụ của InterData thì Hưng đáng giá chất lượng
                          dịch vụ khá là tốt.
                        </p>
                        <p>Hưng cũng dùng dịch vụ rất nhiều bên ở việt nam rồi thì thấy dịch vụ không thua kém bất kể
                          bên nào nhiều khi còn nhỉnh hơn các bên. Hệ thống ổn định, đặc biệt giá thành tốt hơn so với
                          các bên trên thị trường. </p>
                        <p>
                          Mong muốn của Hưng cũng như tất cả khách hàng là InterData sẽ duy trì sự ổn định bền vững ở
                          hiện tại và tương lai. Để web của khách hàng tập trung vào công việc phát triển doanh nghiệp.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix + "/skin/testimonial/vu-minh-dao.jpg"} alt="Vĩnh Minh Đạo - RealDev"
                           title="Vĩnh Minh Đạo - RealDev"
                           description="Vĩnh Minh Đạo - RealDev"
                           slug="vinh-minh-dao-realdev"/>
                    </div>
                    <div className="info">
                      <div className="author">Vĩnh Minh Đạo</div>
                      <div className="job">RealDev</div>
                      <div className="desc">
                        <p>
                          Với tư cách là đơn vị sử dụng trực tiếp và cung cấp dịch vụ website đến khách hàng Toàn quốc.
                          Mình đã sử dụng dịch vụ của các đơn vị cung cấp VPS, Hosting, Dedicate từ trong nước đến nước
                          ngoài. Bên mình có kinh nghiệm trong việc tự vận hành Dedicate, VPS nên rất chú trọng vào việc
                          lựa chọn nhà cung cấp dịch vụ lưu trữ.
                        </p>
                        <p>
                          Được biết đến InterData là công ty chuyên sâu về giải pháp liền mạch như phần cứng cao cấp, hỗ
                          trợ Anti-DDoS, độ trễ thấp và đường truyền kết nối mạnh.
                        </p>
                        <p>
                          Sau khi sử dụng dịch vụ VPS tại đây, mình rất ấn tượng với cấu hình chuẩn chỉnh và giá trị
                          thực
                          tế của dịch vụ. Vì thế mình đánh giá rất cao thái độ cầu thị của toàn thể công ty InterData và
                          chất lượng sản phẩm dịch vụ.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix + "/skin/testimonial/balico.png"} alt="Trịnh Bảo - Balico"
                           title="Trịnh Bảo - Balico"
                           description="Trịnh Bảo - Balico" slug="trinh-bao-balico"/>
                    </div>
                    <div className="info">
                      <div className="author">Trịnh Bảo</div>
                      <div className="job">BALICO</div>
                      <div className="desc">
                        <p>
                          Mình thấy khá hài lòng với dịch vụ Cloud AMD của InterData. Website chạy ổn định, hiệu suất và
                          các tính năng đều đáp ứng tốt nhu cầu của mình.
                        </p>
                        <p>
                          Có lúc cũng gặp vài trục trặc nhỏ, nhưng đội ngũ kỹ thuật xử lý rất nhanh và nhiệt tình. Nhìn
                          chung, dùng dịch vụ của InterData mình cảm thấy rất yên tâm.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix + "/skin/testimonial/anh-truong-phong.jpg"} alt="Trường Phong"
                           title="Trường Phong"
                           description="Trường Phong" slug="truong-phong"/>
                    </div>
                    <div className="info">
                    <div className="author">Trường Phong</div>
                      <div className="job">CÔNG TY TNHH GIẢI PHÁP CÔNG NGHỆ TRƯỜNG PHONG</div>
                      <div className="desc">
                        <p>
                        Từ lúc chuyển qua dùng VPS của InterData, mình thấy website chạy mượt hơn hẳn, hiếm khi gặp lỗi. 
                        Đội ngũ hỗ trợ cũng rất chuyên nghiệp, lúc nào cần là phản hồi liền. Hiện tại thì mình hoàn toàn hài lòng với dịch vụ này.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix+ "/skin/testimonial/nguyen-cao-khanh.jpg"} alt="Nguyễn Cao Khánh Golden Town"
                        title="Nguyễn Cao Khánh Golden Town" description="Nguyễn Cao Khánh Golden Town"
                        slug="nguyen-cao-khanh-golden-town" />
                    </div>
                    <div className="info">
                      <div className="author">Nguyễn Cao Khánh</div>
                      <div className="job">GOLDEN TOWN</div>
                      <div className="desc">
                        <p>
                          Mình dùng VPS bên InterData một thời gian rồi, thấy ổn định với tốc độ xử lý nhanh phết. Bảo
                          mật với hiệu suất cũng tốt nữa. Mà thích nhất là support nhiệt tình, lúc nào cũng túc trực
                          24/7, nhờ vậy mà mình đỡ lo khi chạy web.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix+ "/skin/testimonial/thang-nguyen.jpg"} alt="Thắng Nguyễn - Umix Việt Nam"
                        title="Thắng Nguyễn - Umix Việt Nam" description="Thắng Nguyễn - Umix Việt Nam"
                        slug="thang-nguyen-umix-viet-nam" />
                    </div>
                    <div className="info">
                      <div className="author">Thắng Nguyễn</div>
                      <div className="job">UMIX VIỆT NAM</div>
                      <div className="desc">
                        <p>
                          Tôi đã chuyển website Umix sang chạy ở Interdata, điều tôi hài lòng nhất chính là sự nhiệt
                          tình cả các bạn, hỗ trợ mọi vấn đề một cách nhanh chóng ngay cả lúc nửa đêm.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix+ "/skin/testimonial/tran-manh-hung.jpg"} alt=" Trần Mạnh Hùng - Digizone Việt Nam"
                        title=" Trần Mạnh Hùng - Digizone Việt Nam" description=" Trần Mạnh Hùng - Digizone Việt Nam"
                        slug="tran-manh-hung-digizone-viet-nam" />
                    </div>
                    <div className="info">
                      <div className="author">Trần Mạnh Hùng</div>
                      <div className="job">DIGIZONE VIỆT NAM</div>
                      <div className="desc">
                        <p>
                          Bên mình là Agency về thiết kế web và Ads nên rất chú trọng quan tâm về tính ổn định, bảo mật
                          của VPS, Hosting để đảm bảo chất lượng dịch vụ của bên anh với khách hàng.
                        </p>
                        <p>
                          Từ khi dùng dịch vụ của InterData thì mình thấy hạ tầng bên InterData mạnh, với thường cập
                          nhật các dòng cấu hình server mới, tốc độ kết nối nhanh và đội ngũ hỗ trợ nhiệt tình.
                        </p>
                        <p>
                          Mình tin tưởng vào chất lượng dịch vụ của InterData sẽ luôn đảm bảo được tính ổn định và bảo
                          mật cao, đáp ứng tốt nhu cầu cho các dự án của bên anh.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix + "/skin/testimonial/Anh Đặng Hải Triều.jpg"}
                           alt="dang-hai-trieu-dong-ho-hai-trieu"
                           slug="tran-manh-hung-digizone-viet-nam"
                           title="Đặng Hải Triều - Đồng Hồ Hải Triều"
                      />
                    </div>
                    <div className="info">
                      <div className="author">Đặng Hải Triều</div>
                      <div className="job">ĐỒNG HỒ HẢI TRIỀU</div>
                      <div className="desc">
                        <p>
                          Chất lượng dịch vụ rất tốt! Đội ngũ hỗ trợ mau chóng, 
                      phối hợp nhịp nhàng để hỗ trợ mấy ca khó! Linh hoạt xử lý mấy tình huống ngoài phạm vi trách nhiệm luôn. Rất tuyệt vời.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="swiper-slide">
                  <div className="block">
                    <div className="thumb-res wide">
                      <img src={assetPrefix+ "/skin/testimonial/Taquockhanh.jpg" }
                      alt="Tạ Quốc Khánh"
                      slug="ta-quoc-khanh"
                      title="Tạ Quốc Khánh"  
                    />
                    </div>
                    <div className="info">
                      <div className="author">Tạ Quốc Khánh </div>
                      <div className="job"> Công Ty Cổ Phần Jobkey</div>
                      <div className="desc">
                        <p>
                        Tôi đang sử dụng nhiều VPS tại Interdata chạy hàng nghìn trang web từ 2022 đến nay. Cảm nhận của tôi về dịch vụ là rất tốt,
                         website hoạt động ổn định, đội ngũ hỗ trợ kỹ thuật nhiệt tình và nhanh chóng.
                         Tôi sẽ giới thiệu thêm cho bạn bè và đối tác của mình về dịch vụ của Interdata trong thời gian tới.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="feedback__pagination"></div>
              <div className="feedback__navigation">
                <button className="swiper-nav-button previous">
                  <FaAngleLeft className="fa fa-angle-left"></FaAngleLeft>
                </button>
                <button className="swiper-nav-button next">
                  <FaAngleRight className="fa fa-angle-right"></FaAngleRight>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
    
}