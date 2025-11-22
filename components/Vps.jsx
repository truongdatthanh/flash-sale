"use client";
import React from "react";
import { assetPrefix } from "@/next.config.ts";

const Vps = () => {
  const handleCopy = (text, id) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        // Show success notification
        alert("Đã sao chép nội dung: " + text);
      })
      .catch(() => {
        // Show error notification
        const errorEl = document.getElementById(`${id}-error`);
        if (errorEl) {
          errorEl.style.display = "block";
          setTimeout(() => {
            errorEl.style.display = "none";
          }, 2000); // Hide after 2 seconds
        }
      });
  };
  return (
    <section className="block-bg bg-vps" id="vps">
      <div className="container">
        <div className="row g-4 mb-5 mb-xl-6 align-items-center">
          <div className="col-12 col-lg-6 pe-lg-6">
            <div className="title-box mb-3 wow fadeIn">
              <div className="tt tt-custom-bg mb-2">SĂN DEAL</div>
              <h2
                className="tt-sm tt-border-gradient text-uppercase mb-0 text-shadow"
                data-title="Giảm Giá VPS Đến 71% (Trọn Đời)"
              >
                Giảm Giá VPS Đến 71% (Trọn Đời)
              </h2>
            </div>
            <div className="desc opacity-75 text-white mb-45 wow fadeIn">
              Giảm giá trọn đời đến 71% cho các dịch vụ VPS –  phù hợp dự án dài hạn, giúp Quý khách hàng vừa tiết kiệm vừa đảm bảo hiệu năng – tốc độ ổn định suốt vòng đời dịch vụ.
            </div>
            <div className="row list-codeInput row-cols-1">
              {["LIFE51-VPS-BF25", "LIFE61-VPS-BF25", "LIFE71-VPS-BF25"].map((code, index) => (
                <div
                  className="col wow fadeInLeft"
                  data-wow-delay={`${0.2 + index * 0.1}s`}
                  key={code}
                >
                  <div className="block">
                    <div className="thumb">
                      <img
                        src={`${assetPrefix}/skin/theme/vps${index + 1}.png`}
                        title=""
                      />
                    </div>
                    <div className="form-group">
                      <div className="label-text">
                        <div className="text" id={`textToCopy-${code}`}>
                          {code}
                        </div>
                        <button
                          className="fa-regular fa-copy btn-copy"
                          onClick={() => handleCopy(code, code)}
                        >
                        </button>
                      </div>
                      <div
                        id={`${code}-success`}
                        className="noti__success"
                        style={{ display: "none" }}
                      >
                        <span>
                          <i className="fal fa-check-circle"></i> Đã sao chép
                          thành công
                        </span>
                      </div>
                      <div
                        id={`${code}-error`}
                        className="noti__danger"
                        style={{ display: "none" }}
                      >
                        <span>
                          <i className="fal fa-times-circle"></i> Sao chép thất
                          bại
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-12 col-lg-6 wow fadeIn">
            <div className="thumb">
              <img src={`${assetPrefix}/skin/theme/bg-vps.png`} title="" />
            </div>
          </div>
        </div>
        <div className="row list-linkIndex row-cols-2 row-cols-md-4 w-xxl-90 mx-auto">
          {/* Links */}
          {[
            { url: "//interdata.vn/platinum/", title: "VPS PLATINUM NVME" },
            { url: "//interdata.vn/vps-gold-nvme-u2/", title: "VPS GOLD NVME U.2" },
            {
              url: "//interdata.vn/vps-windows-enterprise/",
              title: "VPS WINDOWS ENTERPRISE",
            },
            { url: "https://interdata.vn/vps-linux/", title: "VPS LINUX" },
          ].map((link, idx) => (
            <div
              className="col zoomOutIn"
              data-wow-delay={`${0.1 + idx * 0.1}s`}
              key={link.url}
            >
              <a className="block" title="" href={link.url} target="_blank">
                <h3 className="tt">{link.title}</h3>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vps;