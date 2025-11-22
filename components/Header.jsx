/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useEffect } from "react";

import { assetPrefix} from "@/next.config.ts";
import $ from "jquery"; 
const DefaulHeader = () => {

    useEffect(() => {
        // Existing functionality
        $("#menu-toggle").on("click", function () {
            $("#navigate").toggleClass("active");
            $("body").toggleClass("menu-open");
            $(this).toggleClass("active");
        });

        $(".menu-slide li").each(function () {
            const $item = $(this);
            if ($item.find("ul").length) {
                $item.addClass("menu-slide-drop").find(">a").append('');
            }
        });

        $(".menu-slide .fa-angle-down").on("click", function () {
            const $parent = $(this).closest("li.menu-slide-drop");
            $parent.siblings().removeClass("open").find("ul").slideUp();
            $parent.toggleClass("open").find(">ul").slideToggle();
        });

        $("[data-clickjs]").on("click", function () {
            const targetId = $(this).attr("data-active");
            $("#" + targetId).toggleClass("active");
            $(this).toggleClass("active");
            $("html,body").toggleClass(`${targetId}-open`);
        });

        // New functionality: Sticky header
        if ($("#header").length) {
            const headerAnchor = $('<div class="header-anchor" id="header-anchor">&nbsp;</div>');
            headerAnchor.insertBefore("#header");

            const handleScroll = () => {
                const e = $("#header-anchor");
                const o = $("#header");
                if ($(window).scrollTop() > e.offset().top) {
                    o.addClass("stick");
                    e.height(o.innerHeight());
                } else {
                    o.removeClass("stick");
                    e.height("");
                }
            };

            $(window).on("load scroll", handleScroll);

            // Cleanup function
            return () => {
                $("#menu-toggle").off("click");
                $(".menu-slide .fa-angle-down").off("click");
                $("[data-clickjs]").off("click");
                $(window).off("load scroll", handleScroll);
            };
        }
    }, []);
return (
  <>
      <header className="header stick" id="header">
          <div className="header__noti">
              <div className="container d-flex">
                  <div className="header__noti-form">
                      <div className="header__noti-item">
                          <ul className="link__list">
                              <li>
                                  <Link className="link__item" alt=""  rel="nofollow" title="" href="https://support.interdata.vn/submitticket.php"><span>Gửi ticket</span> </Link>
                              </li>
                              <li>
                                  <Link className="link__item" alt=""  rel="nofollow" title="" href="//interdata.vn/about-us" ><span>Giới thiệu</span> </Link>
                              </li>
                              <li>
                                  <Link className="link__item" alt=""  rel="nofollow" title="" href="//interdata.vn/contact"  ><span>Liên hệ</span> </Link>
                              </li>
                          </ul>
                      </div>
                      <div className="header__noti-item">
                          <div className="list-icon-social">
                              <Link className="btn rounded-circle btn-facebook" href="https://www.facebook.com/interdata.com.vn"
                                  target="_blank" rel="nofollow">
                                  <i className="fa-brands fa-facebook-f"></i>
                              </Link>
                              <Link className="btn rounded-circle btn-twitter" href="https://twitter.com/Interdatavn" target="_blank"
                                  rel="nofollow">
                                  <i className="fa-brands fa-x-twitter"></i>
                              </Link>
                              <Link className="btn rounded-circle btn-linkedin" href="https://www.linkedin.com/in/interdata-vn/"
                                  target="_blank" rel="nofollow">
                                  <i className="fa-brands fa-linkedin-in"></i>
                              </Link>
                              <Link className="btn rounded-circle btn-pinterest" href="https://www.pinterest.com/interdatavn/"
                                  target="_blank" rel="nofollow">
                                  <i className="fa-brands fa-pinterest"></i>
                              </Link>
                              <Link className="btn rounded-circle btn-youtube" href="https://www.youtube.com/@interdata-vn" target="_blank"
                                  rel="nofollow">
                                  <i className="fa-brands fa-youtube"></i>
                              </Link>
                          </div>
                      </div>
                      <div className="header__noti-item login">
                          <Link className="link-login" alt=""  rel="nofollow" title="" href="//support.interdata.vn/index.php?rp=/login" >
                              <i className="icon fa-solid fa-user"></i>
                              <span className="text">Đăng nhập</span>
                          </Link>
                      </div>
                  </div>
              </div>
          </div>
          <div className="container d-flex">
              <Link className="logo-full" href="/"  rel="nofollow" title="" alt="">
                  <img className="logo" src={assetPrefix+ "/skin/logo.png"} alt="" />
              </Link>
              <nav className="navigate-dym" id="navigate">
                  <div className="menu">
                      <div className="menu-body">
                          <ul className="menu-slide">
                              <li>
                                  <Link href="#"  rel="nofollow" title="" alt="" target="_self">
                                      <span className="menu-slide-drop">
                                          <span>CLOUD SERVER </span>

                                      </span>
                                      <i className="i-drop fa fa-angle-down"></i>
                                  </Link>
                                  <ul className="menu-slide-sub">
                                      <li>
                                          <Link href="https://interdata.vn/amd-epyc-gen3-cloud/"  rel="nofollow" title="" alt=""><span><span>AMD Gen 3
                                              Cloud</span></span> </Link>
                                      </li>
                                      <li>
                                          <Link href="https://interdata.vn/intel-platinum-gen2-cloud/"  rel="nofollow" title="" alt=""><span><span>Intel
                                              Platinum Gen 2 Cloud </span></span> </Link>
                                      </li>
                                  </ul>
                              </li>
                              <li>
                                  <Link href="#"  rel="nofollow" title="" alt=""><span><span>THUÊ VPS</span></span> <i className="i-drop fa fa-angle-down"></i> </Link>
                                  <ul className="menu-slide-sub">
                                      <li>
                                          <Link href="https://interdata.vn/platinum/" title="" alt=""><span><span>VPS Platinum NVMe
                                              U.2</span></span></Link>
                                      </li>

                                      <li>
                                          <Link href="https://interdata.vn/vps-gold-nvme-u2" title="" alt=""><span><span>VPS GOLD NVMe U.2
                                              </span></span></Link>
                                      </li>
                                      <li> 
                                          <Link href="https://interdata.vn/vps-linux" title="" alt=""><span><span>VPS Linux NVMe U.2
                                              </span></span></Link>
                                      </li>
                                      <li>
                                          <Link href="https://interdata.vn/vps-windows-enterprise" title="" alt=""><span><span>VPS Windows NVMe
                                              U.2 </span></span></Link>
                                      </li>
                                  </ul>
                              </li>
                              <li>
                                  <Link href="#"  rel="nofollow" title="" alt="" target="_self"><span><span>THUÊ MÁY CHỦ</span></span> <i className="i-drop fa fa-angle-down"></i> </Link>
                                  <ul className="menu-slide-sub">
                                      <li>
                                          <Link href="https://interdata.vn/vietnam-dedicated-server"  rel="nofollow" title="" alt=""><span><span>Thuê máy chủ
                                              tại Việt Nam</span></span> </Link>
                                      </li>
                                  </ul>
                              </li>
                              <li>
                                  <Link href="#"  rel="nofollow" title="" alt="" target="_self"><span><span>CHỖ ĐẶT MÁY CHỦ</span></span> <i className="i-drop fa fa-angle-down"></i> </Link>
                                  <ul className="menu-slide-sub">
                                      <li>
                                          <Link href="https://interdata.vn/vietnam-co-location"  rel="nofollow" title="" alt=""><span><span>Chỗ đặt máy chủ tại
                                              Việt Nam</span></span> </Link>
                                      </li>
                                      <li>
                                          <Link href="https://interdata.vn/usa-co-location"  rel="nofollow" title="" alt=""><span><span>Chỗ đặt máy chủ tại
                                              USA</span></span> </Link>
                                      </li>
                                  </ul>
                              </li>
                              <li>
                                  <Link href="#"  rel="nofollow" title="" alt="" target="_self"><span><span>HOSTING</span></span> <i className="i-drop fa fa-angle-down"></i> </Link>
                                  <ul className="menu-slide-sub">
                                      <li>
                                          <Link href="https://interdata.vn/hosting-amd-epyc-nvme-u2/"  rel="nofollow" title="" alt="">
                                              <span><span>HOSTING AMD EPYC  NVME U2 </span></span> </Link>
                                      </li>
                                      <li>
                                          <Link href="https://interdata.vn/hosting/seo-hosting"  rel="nofollow" title="" alt=""><span><span>SEO Hosting 20
                                              IP</span></span> </Link>
                                      </li>
                                      <li>
                                          <Link href="https://interdata.vn/hosting/singapore-hosting"  rel="nofollow" title="" alt=""><span><span>Singapore
                                              Hosting</span></span> </Link>
                                      </li>
                                      <li>
                                          <Link href="https://interdata.vn/hosting/nvme-cloud-hosting-1gbps"  rel="nofollow" title="" alt="">
                                              <span>
                                                  <span>NHosting Giá Rẻ NVMe U.2</span>
                                              </span>
                                          </Link>
                                      </li>
                                  </ul>
                              </li>
                              <li>
                                  <Link href="https://interdata.vn/free-hosting"  rel="nofollow" title="" alt="" target="_self"><span><span>FREE
                                      HOSTING</span></span> </Link>
                              </li>
                          </ul>
                      </div>
                  </div>
              </nav>
              <div className="header-right d-flex">
                  <div className="header-right-item contact">
                      <Link className="btn btn-custom-primary" alt=""  rel="nofollow" title="" href="tel:1900.63.68.22">
                          <i className="fa-solid fa-phone me-2"></i><span className="text">1900.63.68.22</span> </Link>
                  </div>
                  <div className="header-right-item menu">
                      <button className="menu-toggle" id="menu-toggle">
                          <span className="line line-1"></span>
                          <span className="line line-2"></span>
                          <span className="line line-3"></span>
                      </button>
                  </div>
              </div>
          </div>
      </header></>
);
};

export default DefaulHeader;
