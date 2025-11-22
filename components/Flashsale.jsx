"use client";
import React, { useEffect, useState } from "react";

const Flashsale = () => {
  // CẤU HÌNH FLASH SALE - DỄ DÀNG CHỈNH SỬA
  const FLASH_SALE_CONFIG = [
    {
      date: "20 November 2025 11:00:00 GMT+07:00",
      duration: 15, // phút
      codes: {
        hosting: "FLASHDEAL2025-HOSTING",
        vps: "FLASHDEAL2025-VPS",
        cloudServer: "FLASHDEAL2025-CLOUD",
      }
    },
    {
      date: "24 November 2025 11:00:00 GMT+07:00",
      duration: 15,
      codes: {
        hosting: "FLASHSALE2025-HOSTING",
        vps: "FLASHSALE2025-VPS",
        cloudServer: "FLASHSALE2025-CLOUD",
      }
    },
    {
      date: "28 November 2025 11:00:00 GMT+07:00",
      duration: 15,
      codes: {
        hosting: "LASTDEAL2025-HOSTING",
        vps: "LASTDEAL2025-VPS",
        cloudServer: "LASTDEAL2025-CLOUD",
      }
    }
  ];

  const [countdown, setCountdown] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    function getPeriodInfo(now) {
      const currentTime = now.getTime();
      
      // Tìm đợt flash sale phù hợp
      for (let i = 0; i < FLASH_SALE_CONFIG.length; i++) {
        const period = FLASH_SALE_CONFIG[i];
        const startTime = new Date(period.date).getTime();
        const endTime = startTime + (period.duration * 60 * 1000);
        
        if (currentTime >= startTime && currentTime < endTime) {
          // Đang trong đợt flash sale
          return {
            status: "active",
            period: i,
            endTime: new Date(endTime),
            codes: period.codes
          };
        } else if (currentTime < startTime) {
          // Chưa tới đợt này
          return {
            status: "waiting",
            period: i,
            startTime: new Date(startTime),
            codes: period.codes
          };
        }
      }
      
      // Đã hết tất cả các đợt
      return {
        status: "expired",
        period: null,
        endTime: now
      };
    }

    function updatePromoCodes(info) {
      const codeElements = document.querySelectorAll(".flash");
      
      if (info.status === "active" && codeElements.length >= 3) {
        codeElements[0].textContent = info.codes.hosting;
        codeElements[1].textContent = info.codes.vps;
        codeElements[2].textContent = info.codes.cloudServer;
      } else {
        codeElements.forEach((element) => {
          element.textContent = "XXXXXX";
        });
      }
    }

    function makeTimer() {
      const now = new Date();
      const info = getPeriodInfo(now);
      
      updatePromoCodes(info);

      let targetTime;
      if (info.status === "active") {
        targetTime = info.endTime;
      } else if (info.status === "waiting") {
        targetTime = info.startTime;
      } else {
        targetTime = now;
      }

      let timeLeft = Math.max(0, (targetTime - now) / 1000);

      if (info.status === "expired") {
        timeLeft = 0;
      }

      let days = Math.floor(timeLeft / 86400);
      let hours = Math.floor((timeLeft - days * 86400) / 3600);
      let minutes = Math.floor((timeLeft - days * 86400 - hours * 3600) / 60);
      let seconds = Math.floor(timeLeft - days * 86400 - hours * 3600 - minutes * 60);

      days = days < 10 ? "0" + days : days;
      hours = hours < 10 ? "0" + hours : hours;
      minutes = minutes < 10 ? "0" + minutes : minutes;
      seconds = seconds < 10 ? "0" + seconds : seconds;

      setCountdown({ days, hours, minutes, seconds });
    }

    makeTimer();
    const timerInterval = setInterval(makeTimer, 1000);

    return () => clearInterval(timerInterval);
  }, []);

  const handleCopy = (textToCopy) => {
    if (textToCopy === "XXXXXX") {
      alert("Mã chưa được công bố. Vui lòng chờ đến giờ bắt đầu!");
      return;
    }
    
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        alert("Đã sao chép mã: " + textToCopy);
      })
      .catch((err) => {
        console.error("Có lỗi xảy ra khi copy: ", err);
      });
  };

  return (
    <section className="block-bg bg-flashsale-container" id="hosting" style={{ paddingTop: 120, paddingBottom: 60 }}>
      <div className="container bg-flashsale">
        <div className="row justify-content-center justify-content-xl-between gy-4">
          <div className="col-sm-8 col-md-6 col-lg-5 col-xl-5">
            <div className="thumb mb-3 container">
              <img src={"https://interdata.vn/canhme/skin/theme/flashSale.png"} className="w-[368px] h-[368px]" alt="" />
            </div>
            <p className="bold-text">FLASH SALE BLACK FRIDAY</p>
            <ul className="note text-white text-justify" style={{ paddingLeft: 0 }}>
              <li className="li-note mb-2">
                Thời gian: 11:00AM ngày 20-24-28/11/2025
              </li>
              <li className="li-note mb-2">
                Số lượng mã: 50 mã Hosting và 20 mã VPS và 10 mã Cloud Server
              </li>
              <li className="li-note mb-2">
                Chương trình áp dụng khi Quý khách đăng ký chu kỳ 12 tháng
              </li>
              <li className="li-note mb-2">
                Ưu tiên những khách hàng thanh toán nhanh và sớm nhất
              </li>
              <li className="li-note mb-2">
                Các hóa đơn không được thanh toán sau 15 phút kể từ khi khởi tạo sẽ bị xóa
              </li>
              <li className="li-note mb-2" style={{ textAlign: "start" }}>
                Chương trình không áp dụng cho các gói dịch vụ đặc biệt, - Promo, - Special và các chương trình khuyến mãi khác
              </li>
            </ul>
          </div>

          <div
            className="col-lg-6 d-flex justify-content-center items-center"
            style={{ flexDirection: "column" }}
          >
            <div
              className="tt-sm text-center tt-border-gradient text-normal"
              data-title="Săn ngay kẻo hết"
            >
              Săn ngay kẻo hết
            </div>
            <div className="countdownTime" id="countDown" style={{ marginBottom: 48 }}>
              <div className="day">
                <span className="number">{countdown.days}</span>
                <span className="label">ngày</span>
              </div>
              <div className="hour">
                <span className="number">{countdown.hours}</span>
                <span className="label">giờ</span>
              </div>
              <div className="minute">
                <span className="number">{countdown.minutes}</span>
                <span className="label">phút</span>
              </div>
              <div className="second">
                <span className="number">{countdown.seconds}</span>
                <span className="label">giây</span>
              </div>
            </div>
            <div className="list-codeFS row row-cols-1">
              <div className="col">
                <div className="block">
                  <div className="custom-bold" style={{ marginBottom: 10 }}>HOSTING GIẢM 99% (Onetime)</div>
                  <div className="info">
                    <div className="gradient-box" htmlFor="codeFS">
                      <div className="text flash" id="textToCopy">XXXXXX</div>
                      <button
                        className="fa-regular fa-copy btn-copy"
                        id="copyButton"
                        onClick={(e) =>
                          handleCopy(
                            e.target
                              .closest(".info")
                              .querySelector(".text.flash").textContent
                          )
                        }
                      />
                    </div>

                    <div className="group-btn" style={{ width: "45%" }}>
                      <a
                        className="btn btn-custom-primary"
                        alt=""
                        title=""
                        target="_blank"
                        href="https://interdata.vn/thue-hosting/"
                      >
                        <span>XEM PLAN HOSTING</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col">
                <div className="block">
                  <div className="custom-bold" style={{ marginBottom: 10 }}>VPS GIẢM 88% (Onetime)</div>
                  <div className="info">
                    <div className="gradient-box" htmlFor="codeFS">
                      <div className="text flash" id="textToCopy">XXXXXX</div>
                      <button
                        className="fa-regular fa-copy btn-copy"
                        id="copyButton"
                        onClick={(e) =>
                          handleCopy(
                            e.target
                              .closest(".info")
                              .querySelector(".text.flash").textContent
                          )
                        }
                      />
                    </div>
                    <div className="group-btn" style={{ width: "45%" }}>
                      <a
                        className="btn btn-custom-primary"
                        alt=""
                        title=""
                        target="_blank"
                        href="https://interdata.vn/thue-vps/"
                      >
                        <span>XEM PLAN VPS</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col">
                <div className="block">
                  <div className="custom-bold" style={{ marginBottom: 10 }}>CLOUD SERVER GIẢM 68% (Onetime)</div>
                  <div className="info">
                    <div className="gradient-box" htmlFor="codeFS">
                      <div className="text flash" id="textToCopy">XXXXXX</div>
                      <button
                        className="fa-regular fa-copy btn-copy"
                        id="copyButton"
                        onClick={(e) =>
                          handleCopy(
                            e.target
                              .closest(".info")
                              .querySelector(".text.flash").textContent
                          )
                        }
                      />
                    </div>
                    <div className="group-btn" style={{ width: "45%" }}>
                      <a
                        className="btn btn-custom-primary"
                        alt=""
                        title=""
                        target="_blank"
                        href="https://interdata.vn/cloud-server/"
                      >
                        <span>XEM PLAN CLOUD SERVER</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Flashsale;
