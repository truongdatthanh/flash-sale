/* eslint-disable @next/next/no-img-element */

import { assetPrefix} from "@/next.config.ts";
import { text } from "stream/consumers";

export default function Footer() {
  const date = new Date();
  const year = date.getFullYear(); 

  return (
    <>
    <footer className="footer">
      <div className="block-bg bg-contact">
        <div className="container">
          <div className="row g-3 g-lg-4 align-items-center">
            <div className="col-md-6 col-lg-8">
              <div className="tt-lg text-white mb-0">
                Bạn cần giải đáp? Liên hệ với chúng tôi
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="group-btn d-flex align-items-center justify-content-md-end flex-wrap gap-2">
                <a className="btn btn-lg btn-custom-primary btn-icon rounded-pill" alt="" title="" href="#">
                  <span>Live Chat</span><i className="fa-light fa-comments"></i>
                </a>
                <a className="btn btn-lg btn-custom-white rounded-pill" alt="" title="" href="tel:1900636822">
                  <span>1900.63.68.22</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row gx-xl-5">
          <div className="footer-col col-md-12 col-lg-4 footer-logo">
            <a className="logo-full" href="https://interdata.vn/" title="" alt=""><img className="logo"
                src={assetPrefix +"/skin/logo-footer.png"} alt="" /></a>
            <div className="picon address">
              <i className="fal fa-light fa-house"></i>
              <div className="form-group">
                <div className="form d-flex">
                  <div className="label">VPĐD:</div>&ensp;
                  <div className="text">
                    <a href="https://maps.app.goo.gl/ZxSPDiAQerFgVw5RA" rel="nofollow">
                    240 Nguyễn Đình Chính, P. Phú Nhuận,<br/>  TP. Hồ Chí Minh</a>
                  </div> 
                </div>

              </div>
            </div>
            <div className="picon address">
              <i className="fal fa-location-dot"></i>
              <div className="form-group">

                <div className="form d-flex">
                  <div className="label">VPGD:</div> &ensp;
                  <div className="text">
                    <a href="https://maps.app.goo.gl/JdnrU5N9xWYKShqt5" rel="nofollow" style={{textAlign: "start"}}>
                    Số 211 Đường số 5, KĐT Lakeview City, P. Bình Trưng, TP. Hồ Chí Minh
                    </a>

                  </div>
                </div>
              </div>
            </div>
            <div className="picon">
              <i className="fal fa-phone-volume"></i><a href="tel:1900.636822" title="" alt=""
                target="_self">1900.636822</a>
            </div>
          
            <div className="picon">
              <i className="fal fa-globe"></i><a href="//interdata.vn" title="" alt="" target="_self"
                rel="nofollow">InterData.vn</a>
            </div>
            <div className="list-cerfication">
              <a href="#" alt="" title="" >
                <img src={assetPrefix +"skin/thongbao-bct.png"} alt="" />
              </a>
              <a href="#" alt="" title="" >
                <img src={assetPrefix +"skin/dmca.png"} alt="" />
              </a>
              <a href="#" alt="" title="" >
                <img src={assetPrefix +"skin/ipv6.png"} alt="" />
              </a>
              <a href="#" alt="" title="" >
                <img src={assetPrefix +"skin/iso.png"} alt="" />
              </a>
            </div>
          </div>
          <div className="footer-col col-md-12 col-lg-8">
            <div className="row gy-4">
              <div className="col-md-6 col-lg-4">
                <div className="footer-tt tt-xs text-uppercase">DỊCH VỤ</div>
                <ul className="list-style-angle">
                  <li>
                    <a href="https://interdata.vn/thue-vps/" title="" alt="" target="_self" rel="nofollow">Thuê VPS</a>
                  </li>
                  <li>
                    <a href="https://interdata.vn/cloud-server/" title="" alt="" target="_self" rel="nofollow">Cloud
                      Server</a>
                  </li>
                  <li>
                    <a href="https://interdata.vn/thue-hosting/" title="" alt="" target="_self"
                      rel="nofollow">Hosting</a>
                  </li>
                  <li>
                    <a href="https://interdata.vn/vietnam-dedicated-server" title="" alt="" target="_self"
                      rel="nofollow">Thuê máy
                      chủ</a>
                  </li>
                  <li>
                    <a href="https://interdata.vn/vietnam-co-location" title="" alt="" target="_self" rel="nofollow">Chỗ
                      đặt máy chủ</a>
                  </li>
                </ul>
              </div>
              <div className="col-md-6 col-lg-4">
                <div className="footer-tt tt-xs text-uppercase">THÔNG TIN</div>
                <ul className="list-style-angle">
                  <li>
                    <a href="https://interdata.vn/about-us" rel="nofollow" title="" alt="" target="_self">Giới thiệu</a>
                  </li>
                  <li>
                    <a href="https://interdata.vn/contact" rel="nofollow" title="" alt="" target="_self">Liên hệ</a>
                  </li>
                  <li>
                    <a href="/blog" title="" alt="" target="_self">Blog</a>
                  </li>
                  <li>
                    <a href="/blog/khuyen-mai/" rel="nofollow" title="" alt="" target="_self">Khuyến mãi</a>
                  </li>
                  <li>
                    <a href="/blog/su-kien/" rel="nofollow" title="" alt="" target="_self">Sự kiện</a>
                  </li>
                </ul>
              </div>
              <div className="col-md-12 col-lg-8 order-lg-4">
                <div className="footer-tt tt-xs text-uppercase">CHÍNH SÁCH</div>
                <ul className="list-style-angle list-column">
                  <li>
                    <a href="/terms-and-condition" rel="nofollow" title="" alt="" target="_self">Điều khoản sử dụng</a>
                  </li>
                  <li>
                    <a href="/gdpr" rel="nofollow" title="" alt="" target="_self">GDPR</a>
                  </li>
                  <li>
                    <a href="/privacy-policy" rel="nofollow" title="" alt="" target="_self">Chính sách bảo mật</a>
                  </li>
                  <li>
                    <a href="/chinh-sach-xu-ly-khieu-nai" rel="nofollow" title="" alt="" target="_self">Chính sách xử lý
                      khiếu nại</a>
                  </li>
                  <li>
                    <a href="/chinh-sach-thanh-toan" rel="nofollow" title="" alt="" target="_self">Chính sách thanh
                      toán</a>
                  </li>
                  <li>
                    <a href="/chinh-sach-bao-hanh" rel="nofollow" title="" alt="" target="_self">Chính sách bảo hành</a>
                  </li>
                  <li>
                    <a href="/refund-policy" rel="nofollow" title="" alt="" target="_self">Chính sách hoàn tiền</a>
                  </li>
                  <li>
                    <a href="/service-level-agreement" rel="nofollow" title="" alt="" target="_self">Cam kết dịch vụ</a>
                  </li>
                  <li>
                    <a href="/huong-dan-thanh-toan-vnpay" title="" alt="" target="_self" rel="nofollow">Hướng dẫn thanh
                      toán trên VNPay</a>
                  </li>
                </ul>
              </div>
              <div className="col-md-6 col-lg-4">
                <div className="footer-tt tt-xs text-uppercase">ĐỐI TÁC</div>
                <ul className="list-style-angle">
                  <li>
                    <a href="#" title="" alt="" target="_self">#CODETAY</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copyr">
        <div className="container">
          <div className="d-flex align-items-center justify-content-md-between flex-wrap">
            <div className="col-left">
              <div>© {year} <b>InterData</b>. All Rights Reserved.</div>
              <div className="txt__tb">
                MST: 0316918910 - Cấp ngày 28/06/2021 - tại Sở KH và ĐT TP.
                HCM. Mã ĐDKD: 0001
              </div>
            </div>
            <div className="col-right">
              <div className="thumb">
                <img src={assetPrefix +"/skin/icon-nh.png"} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
