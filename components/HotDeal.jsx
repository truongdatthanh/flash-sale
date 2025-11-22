"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";



const  Deal = () => {

  const products = [
    {
      title: "VPS STANDARD FRIDAY",
      price: 1999000, // Use number for proper formatting
      duration: "/2 năm",
      link: "https://support.interdata.vn/index.php?rp=/store/black-friday/standard-friday",
      features: [
        "2 vCPU AMD đời mới",
        "4GB RAM (+2GB chu kỳ 3 năm)",
        "50GB SSD NVMe G4 R10",
        "Unlimited Bandwidth",
        "1Gbps Network Port",
        "Quà tặng áo thun InterData (*)",
      ],
    },
    {
      title: "HOSTING 13",
      price: 599000,
      duration: "/2 năm",
      link: "https://support.interdata.vn/index.php?rp=/store/black-friday/hosting-13",
      features: [
        "13GB NVMe U.2 Gen 4",
        "4 vCore AMD 3.20GHz",
        "4GB RAM",
        "1Gbps Network",
        "Unlimited Bandwidth",
        "Unlimited Domain",
        "Unlimited Database",
        "Unlimited FTP",
        "cPanel Web Control",
        "Free SSL",
        "Jetbackup",
        "Cloud Linux",
        "Imunify360",
        "1 Click Install WordPress",
        "Daily Backup",
      ],
    },
    {
      title: "VPS PRIME FRIDAY",
      price: 3456789,
      duration: "/2 năm",
      link: "https://support.interdata.vn/index.php?rp=/store/black-friday/prime-friday",
      features: [
        "4 vCPU AMD đời mới",
        "8GB RAM (+4GB chu kỳ 3 năm)",
        "80GB SSD NVMe G4 R10",
        "Unlimited Bandwidth",
        "1Gbps Network Port",
        "Quà tặng 50GB S3 Storage",
      ],
    },
  ];

  const numberFormat = (number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(number);
  };

  return (

        <div className="container">
          <div className="title-box text-center mb-3">
            <div className="tt tt-custom-bg mb-2">Special</div>
            <h2
                className="tt-md tt-border-gradient text-uppercase mb-0 text-shadow"
                data-title="Hot Deal"
            >
              Hot Deal
            </h2>
          </div>
          <div className="desc text-center opacity-75 text-white mb-45">
            Các gói ưu đãi đặc biệt chỉ có duy nhất trong mùa Black Friday
          </div>

          <div className="hotDeal__slider swiper wow zoomIn" id="price">
            <Swiper
                spaceBetween={10}
                slidesPerView={3}
                loop={false}
                breakpoints={{
                  150: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                    direction: "vertical",
                    height: "auto",
                  },
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                    direction: "horizontal",
                  },
                }}
            >
              {products.map((product, index) => (
                  <SwiperSlide key={index}>
                    <div className="block">
                      <div className="ribbon ribbon-top-left">
                        <span>Last Order</span>
                      </div>
                      <h3 className="tt">
                        <span>{product.title}</span>
                      </h3>

                      <div className="price">
                    <span className="price-origin">
                      {numberFormat(product.price)}
                    </span>
                        <span className="txt-small">{product.duration}</span>
                      </div>
                      <a
                          className="btn btn-custom-primary rounded-pill"
                          href={product.link}
                          rel="nofollow"
                      >
                        Đăng ký ngay
                      </a>

                      {/* Pass the features array directly */}
                      <FeatureList features={product.features}/>
                    </div>
                  </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

  );
};

// Updated FeatureList component
const FeatureList = ({ features }) => {
  const [showAll, setShowAll] = useState(false);

  return (
    <div>
      <ul className="list-featured">
        {features.slice(0, showAll ? features.length : 6).map((feature, i) => (
          <li key={i}>
            <span>
              <strong>{feature}</strong>
            </span>
          </li>
        ))}
      </ul>
      {features.length > 6 && (
        <a className="load-more btn-load-list" onClick={() => setShowAll(!showAll)}>
          <span>
            {showAll ? "Thu gọn" : "Xem thêm"} <i className="fa fa-angle-down"></i>
          </span>
        </a>
      )}
    </div>
  );
};

export default Deal;
