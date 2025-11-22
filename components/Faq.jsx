"use client";

import { useEffect } from "react";
// import lozad from "lozad";
import $ from "jquery";

export default function Faq() {
  useEffect(() => {
    $(document).ready(function () {
      $(".faq-collapse").slideUp();

      // Mở câu hỏi đầu tiên chỉ khi màn hình lớn hơn 768px
      if ($(window).width() >= 768) {
        $(".faq-links").first().addClass("open-toggle");
        $(".faq-collapse").first().slideDown();
      }

      $(".faq-links").each(function () {
        let e = $(this);
        e.on("click", function (n) {
          let currentCollapse = e.next(".faq-collapse");

          if ($(window).width() < 768) {
            if (currentCollapse.is(":visible")) {
              e.removeClass("open-toggle");
              currentCollapse.slideUp();
            } else {
              e.addClass("open-toggle");
              currentCollapse.slideDown();
            }
          } else {
            $(".faq-links").not(e).removeClass("open-toggle");
            $(".faq-collapse").not(currentCollapse).slideUp();
            e.toggleClass("open-toggle");
            currentCollapse.slideToggle();
          }

          n.preventDefault();
        });
      });
    });
  }, []);

  return (
      <>
        <section className="block-bg">
          <div className="container bg-faq">
            <div className="title-box text-center mb-3">
              <div className="tt tt-custom-bg mb-2">{"FAQ'S"}</div>
              <h2 className="tt-md tt-gradient text-uppercase mb-0">
                CÂU HỎI THƯỜNG GẶP
              </h2>
            </div>
            <div className="block-faqIndex row gx-3">
              <div className="col-12 col-md-6">
                <div className="faq-items">
                  <a className="faq-links open-toggle" role="button" alt="" title="" data-toggle="#FAQ01">Tại sao nên
                    chọn
                    InterData trong dịp Black Friday 2025 này?</a>
                  <div className="faq-collapse faq-content" id="FAQ01">
                    <ul>
                      <li>Giá CỰC SỐC: Hosting/VPS/Cloud Server cấu hình chip AMD EPYC & SSD NVMe giảm giá sập sàn đến
                        80%.
                      </li>
                      <li>Tốc độ vượt trội: Trải nghiệm tốc độ xử lý nhanh như chớp, website load mượt mà.</li>
                      <li>Ổn định tuyệt đối: Hệ thống máy chủ hiện đại, uptime lên đến 99.99%, đảm bảo website hoạt động
                        liên tục.
                      </li>
                      <li>Bảo mật tối ưu: Công nghệ bảo mật tiên tiến, chống DDoS hiệu quả, dữ liệu luôn được an toàn.
                      </li>
                      <li>Đa dạng CMS: Hỗ trợ đa dạng các hệ thống quản trị nội dung (CMS) phổ biến như Wordpress,
                        Joomla,
                        Laravel, Magento, Drupal,..
                      </li>
                      <li>Hỗ trợ 24/7: Đội ngũ kỹ thuật chuyên nghiệp, tận tâm, sẵn sàng hỗ trợ bạn mọi lúc mọi nơi.
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ02">Ưu đãi Black Friday tháng
                    11
                    tại InterData kéo dài trong bao lâu?</a>
                  <div className="faq-collapse faq-content" id="FAQ02">
                    Ưu đãi Black Friday của InterData sẽ kéo dài từ ngày 1/11/2025 đến hết ngày 30/11/2025.
                  </div>
                </div>

                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ04">Các ưu đãi Black Friday
                    tháng
                    11 có áp dụng cho tất cả các dịch vụ tại InterData không?</a>
                  <div className="faq-collapse faq-content" id="FAQ04">
                    <p>
                      Các mã giảm giá Black Friday của chúng tôi áp dụng cho nhiều dịch vụ khác nhau bao gồm Hosting,
                      VPS
                      và Cloud Server. Hãy xem xét chi tiết từng gói để tìm ra lựa chọn phù hợp nhất với nhu cầu của
                      bạn.
                    </p>

                  </div>
                </div>
                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ05">Hosting WordPress có được
                    bao
                    gồm trong chương trình Black Friday không?</a>
                  <div className="faq-collapse faq-content" id="FAQ05">
                    <p>
                      Có, các ưu đãi Black Friday của chúng tôi bao gồm cả Hosting WordPress. Bạn sẽ được trải nghiệm
                      hiệu
                      suất vượt trội và các tính năng tối ưu hóa dành riêng cho trang web WordPress với mức giá ưu đãi.
                    </p>

                  </div>
                </div>
                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ06">Tôi có thể chuyển website
                    WordPress hiện tại của mình sang InterData trong dịp này không?</a>
                  <div className="faq-collapse faq-content" id="FAQ06">
                    <p>
                      Có! Chúng tôi cung cấp dịch vụ chuyển dữ liệu miễn phí bao gồm cả website Wordpress. Đội ngũ kỹ
                      thuật sẽ hỗ trợ bạn trong việc chuyển dữ liệu một cách suôn sẻ không gây ảnh hưởng đến website của
                      bạn.
                    </p>

                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6">

                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ07">Tôi có thể hủy dịch vụ và
                    được hoàn tiền nếu không hài lòng?</a>
                  <div className="faq-collapse faq-content" id="FAQ07">
                    <p>
                      InterData có chính sách hoàn tiền trong vòng 30 ngày nếu bạn không hài lòng với dịch vụ của mình
                    </p>

                  </div>
                </div>
                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ08">Sau khi đăng ký, mất bao
                    lâu
                    để dịch vụ của tôi được kích hoạt?</a>
                  <div className="faq-collapse faq-content" id="FAQ08">
                    <p>
                      Sau khi quý khách hoàn tất đăng ký và thanh toán hoá đơn, ngay lập tức InterData sẽ gửi thông tin
                      tài khoản quản trị qua Email cho khách hàng.
                    </p>

                  </div>
                </div>
                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ09">
                    Các gói dịch vụ Black Friday có bao gồm hỗ trợ kỹ thuật không?</a>
                  <div className="faq-collapse faq-content" id="FAQ09">
                    <p>
                      Có! Tất cả các gói dịch vụ đều được hỗ trợ kỹ thuật 24/7 trong suốt thời gian sử dụng, kể cả khi
                      bạn
                      mua với giá ưu đãi Black Friday.
                    </p>

                  </div>
                </div>

                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ10">Có cần thêm chi phí nào
                    sau
                    khi đăng ký không?</a>
                  <div className="faq-collapse faq-content" id="FAQ10">
                    <p>
                      Không, bạn chỉ cần thanh toán số tiền ghi trong đơn hàng. Không có phí ẩn hoặc chi phí phát sinh
                      nào
                      thêm sau khi đăng ký dịch vụ.
                    </p>
                  </div>
                </div>
                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ11">Một số lưu ý khi sử dụng
                    Coupon giảm giá Black Friday tại InterData</a>
                  <div className="faq-collapse faq-content" id="FAQ11">
                    <ul>
                      <li>Nhập mã coupon đúng cách: Hãy nhập mã coupon tại giỏ hàng khi thanh toán để áp dụng khuyến
                        mãi.
                        Nếu quên nhập, đơn hàng sẽ không được hưởng ưu đãi. Mã coupon có hạn sử dụng đến 24h ngày
                        30/11/2025.
                      </li>
                      <li>Không kết hợp nhiều mã: Mỗi đơn hàng chỉ áp dụng một mã coupon. Để tiết kiệm tốt nhất, hãy
                        chọn
                        mã có giá trị giảm giá cao nhất.
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="faq-items">
                  <a className="faq-links" role="button" alt="" title="" data-toggle="#FAQ12">Các từ khóa liên quan</a>
                  <div className="faq-collapse faq-content" id="FAQ12">
                    <ul>
                      <li>hosting black friday</li>
                      <li>khuyến mãi black friday hosting</li>
                      <li>khuyến mãi hosting tháng 11</li>
                      <li>giảm giá hosting black friday</li>
                      <li>deal hosting black friday</li>
                      <li>wordpress hosting black friday</li>
                      <li>canh me hosting</li>
                      <li>vps black friday</li>
                      <li>deal vps black friday</li>
                      <li>giảm giá vps black friday</li>
                      <li>khuyến mãi vps black friday</li>
                      <li>khuyến mãi vps tháng 11</li>
                      <li>canh me vps</li>
                      <li>cloud server black friday</li>
                      <li>ưu đãi black friday cloud server</li>
                      <li>khuyến mãi cloud server tháng 11</li>
                      <li>giảm giá cloud server black friday</li>
                      <li>coupon cloud server black friday</li>
                      <li>canh me cloud server</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
  );
}
