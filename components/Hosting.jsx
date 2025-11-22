"use client";
import React, { useState } from "react";
import { assetPrefix } from "@/next.config.ts";

const Hosting = () => {
  const [copyStatus, setCopyStatus] = useState("");

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(
      () => {
        setCopyStatus("success");
        alert("Đã sao chép nội dung: " + text);
        setTimeout(() => setCopyStatus(""), 2000);
      },
      () => {
        setCopyStatus("failure");
        setTimeout(() => setCopyStatus(""), 2000);
      }
    );
  };

  return (
    <>
      <section className="block-bg bg-hosting" id="hosting">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-6 order-lg-2 ps-lg-6">
              <div className="title-box mb-3 wow fadeIn">
                <div className="tt tt-custom-bg mb-2">SĂN DEAL</div>
                <h2
                  className="tt-sm tt-border-gradient text-uppercase mb-0 text-shadow"
                  data-title="Giảm Giá Hosting Đến 81% (Trọn Đời)"
                >
                  Giảm Giá Hosting Đến 81% (Trọn Đời)
                </h2>
              </div>
              <div className="desc opacity-75 text-white mb-45 wow fadeIn">
                Giảm giá các dịch vụ Hosting đến 81% định kỳ trọn đời giúp tối ưu chi phí, không lo tăng giá về sau — phù hợp cho doanh nghiệp và cá nhân muốn tối ưu chi phí duy trì dài hạn.
              </div>
              <div className="row list-codeInput row-cols-1">
                {[
                  { code: "LIFE61-HOST-BF25", delay: "0.2s", promo: "/skin/theme/hosting1.png" },
                  { code: "LIFE71-HOST-BF25", delay: "0.3s", promo: "/skin/theme/hosting2.png" },
                  { code: "LIFE81-HOST-BF25", delay: "0.4s", promo: "/skin/theme/hosting3.png" },
                ].map((item, index) => (
                  <div
                    className="col wow fadeInLeft"
                    data-wow-delay={item.delay}
                    key={index}
                  >
                    <div className="block">
                      <div className="thumb">
                        <img
                          src={assetPrefix + item.promo}
                          alt=""
                          title=""
                        />
                      </div>
                      <div className="form-group">
                        <input
                          className="form-control"
                          defaultValue={item.code}
                          hidden
                          alt=""
                          title=""
                          name={item.code}
                          id={`code${item.code}`}
                        />
                        <div className="label-text">
                          <div className="text">{item.code}</div>
                          <button
                            className="fa-regular fa-copy btn-copy"
                            onClick={() => copyToClipboard(item.code)}
                          >

                          </button>
                        </div>
                        {copyStatus === "success" && (
                          <div className="noti__success">
                            <span>
                              <i className="fal fa-check-circle"></i> Đã sao
                              chép thành công
                            </span>
                          </div>
                        )}
                        {copyStatus === "failure" && (
                          <div className="noti__danger">
                            <span>
                              <i className="fal fa-times-circle"></i> Sao chép
                              thất bại
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-lg-6 order-lg-1 wow fadeIn">
              <div className="thumb">
                <img
                  src={`${assetPrefix}/skin/theme/bg-hosting.png`}
                  alt=""
                  title=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hosting;
