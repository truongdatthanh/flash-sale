"use client";
import React from 'react';
import { assetPrefix } from "@/next.config.ts";
const Cloud = () => {
  const handleCopy = (textToCopy) => {
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        alert("Đã sao chép nội dung: " + textToCopy);
      })
      .catch((err) => {
        console.error("Có lỗi xảy ra khi copy: ", err);
      });
  };

  return (
    <>
      <section className="block-bg bg-cloudserver" id="cloudserver">
        {/* <svg width="1630" height="1826" viewBox="0 0 1630 1826" fill="none" xmlns="http://www.w3.org/2000/svg"
          className="shape-absolute shape-3">
          <g filter="url(#filter0_b_268_667)">
            <ellipse cx="631.037" cy="622.18" rx="422.694" ry="471.005" transform="rotate(-52.4484 631.037 622.18)"
              fill="url(#paint0_radial_268_667)" />
          </g>
          <g filter="url(#filter1_b_268_667)">
            <ellipse cx="863.129" cy="1079.44" rx="662" ry="685" transform="rotate(-97.5674 863.129 1079.44)"
              fill="url(#paint1_radial_268_667)" fillOpacity="0.86" />
          </g>
          <defs>
            <filter id="filter0_b_268_667" x="173.335" y="176.914" width="915.404" height="890.531"
              filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feGaussianBlur in="BackgroundImageFix" stdDeviation="2" />
              <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_268_667" />
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_268_667" result="shape" />
            </filter>
            <filter id="filter1_b_268_667" x="174.447" y="412.958" width="1377.37" height="1332.97"
              filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feGaussianBlur in="BackgroundImageFix" stdDeviation="2" />
              <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_268_667" />
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_268_667" result="shape" />
            </filter>
            <radialGradient id="paint0_radial_268_667" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
              gradientTransform="translate(631.037 622.18) rotate(90) scale(471.005 422.694)">
              <stop stopColor="#E388D3" />
              <stop offset="1" stopColor="#E388D3" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="paint1_radial_268_667" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
              gradientTransform="translate(863.129 1079.44) rotate(90) scale(685 662)">
              <stop offset="0.03" stopColor="#5442AC" />
              <stop offset="1" stopColor="#5442AC" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg> */}
        <div className="container">
          <div className="row g-4 mb-5 mb-xl-6 align-items-center">
            <div className="col-12 col-lg-6 order-lg-2 ps-lg-6">
              <div className="title-box mb-3 wow fadeIn">
                <div className="tt tt-custom-bg mb-2">SĂN DEAL</div>
                <h2 className="tt-sm tt-border-gradient text-uppercase mb-0 text-shadow" data-title="Giảm Giá Cloud Server Đến 61% (Trọn Đời)">
                  Giảm Giá Cloud Server Đến 61% (Trọn Đời)
                  <div data-title="CLOUD SERVER">CLOUD SERVER</div>
                </h2>
              </div>
              <div className="desc opacity-75 text-white mb-45 wow fadeIn">
                Cloud Server giảm sâu đến 61% trọn đời, đảm bảo hiệu năng cao, uptime ổn định và chi phí duy trì thấp — tối ưu cho doanh nghiệp cần hạ tầng linh hoạt.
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
                          src={`${assetPrefix}/skin/theme/cloud${index + 1}.png`}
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
            <div className="col-12 col-lg-6 order-lg-1 wow fadeIn">
              <div className="thumb">
                <img src={assetPrefix + "/skin/theme/bg-cloudserver.png"} alt="" title="" />
              </div>
            </div>
          </div>
          <div
            className="row list-linkIndex justify-content-center row-cols-2 row-cols-md-4 w-xxl-90 mx-auto align-items-stretch">
            <div className="col wow zoomOutIn " data-wow-delay="0.2s">
              <a className="block  flex-column justify-content-center align-items-center h-100" alt="" title=""
                href="https://interdata.vn/amd-epyc-gen3-cloud/" target="_blank">
                <h3 className="tt">AMD Gen3 Cloud</h3>
              </a>
            </div>
            <div className="col wow zoomOutIn " data-wow-delay="0.3s">
              <a className="block flex-column justify-content-center align-items-center h-100" alt="" title=""
                href="https://interdata.vn/intel-platinum-gen2-cloud/" target="_blank">
                <h3 className="tt">Intel Platinum Gen2 Cloud</h3>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Cloud;