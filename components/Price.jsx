"use client";
import React, { useState } from "react";
import { Swiper } from "swiper/react";
import { assetPrefix } from "@/next.config.ts";
import "swiper/css";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";

export const Price = ({ products }) => {
    // Hàm định dạng tiền tệ (VND)
    const numberFormat = (number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(number);
    };
    const VPS_PIDS = [463, 464, 465];
    const productVPS = products.filter((x) => VPS_PIDS.includes(x.pid));
    const CLOUND_PIDS = [466, 467, 468];
    const productClound = products.filter((x) => CLOUND_PIDS.includes(x.pid));
    const HostingPIDS = [462]
    const productHosting = products.filter((x) => HostingPIDS.includes(x.pid));

    const [showCloud, setShowCloud] = useState(true);
    const [showVPS, setShowVPS] = useState(true);
    const [showHosting, setShowHosting] = useState(true)
    return (

        <div className="container">
            <div className="title-box text-center mb-3">
                {/*<div className="tt tt-custom-bg mb-2">Special</div>*/}
                <h2
                    className="tt-md tt-border-gradient text-uppercase mb-0 text-shadow"
                    data-title="Hot Deal"
                >
                    Hot Deal
                </h2>
            </div>
            <div className="desc text-center opacity-75 text-white mb-4">
                Các gói ưu đãi đặc biệt chỉ có duy nhất trong mùa Black Friday
            </div>

            <div className="hotDeal__slider swiper zoomIn" id="price">
                <Swiper
                    spaceBetween={10}
                    slidesPerView={3}
                // breakpoints={{
                //     150: {
                //         slidesPerView: 3,
                //         spaceBetween: 10,
                //         direction: "vertical",
                //         height: "auto",
                //     },
                //     768: {
                //         slidesPerView: 3,
                //         spaceBetween: 30,
                //         direction: "horizontal",
                //     },
                // }}
                >
                    {/* <div className="row" > */}
                    {/* {products.map((product, index) => {
                            const forceBiennially = product?.name === 'BF25 - HOST - POWER PLATINUM';
                            const isAnnualUnavailable = product?.pricing?.VND?.annually === -1;
                            const useBiennially = forceBiennially || isAnnualUnavailable;
                            const displayPrice = useBiennially ? product?.pricing?.VND?.biennially : product?.pricing?.VND?.annually;
                            const durationLabel = useBiennially ? "/2 năm" : "/1 năm";
                            return (
                                <div className="col-md-4 col-sm-6 mb-4" key={index} >
                                    <div className="block ">
                                        {product?.name === 'BF25 - HOST - POWER PLATINUM' && (
                                            <div className="ribbon ribbon-top-left">
                                                <span>Best Seller</span>
                                            </div>
                                        )}
                                        <div className="tag">
                                            <span>Hot Deal</span>
                                        </div>
                                        <h3 className="tt">
                                            <span>{product.name}</span>
                                        </h3>

                                        <div className="price">
                                            <span className="price-origin">
                                                {numberFormat(displayPrice)}
                                            </span>
                                            <span className="txt-small">{durationLabel}</span>
                                        </div>
                                        <a
                                            className="btn btn-custom-primary rounded-pill"
                                            href={product.product_url}
                                            rel="nofollow"
                                        >
                                            Đăng ký ngay
                                        </a>
                                        <FeatureList description={product.description} />
                                    </div>
                                </div>
                            );
                        })} */}
                    {/* </div> */}

                    <div className="row">
                        <div className="w-100" style={{ paddingLeft: 20, paddingRight: 20 }}>
                            <div style={{ backgroundColor: "#0060f7", marginBottom: 12, borderRadius: 20 }} className="p-4 px-5">
                                <div className="d-flex justify-content-between align-items-center" style={{ marginBottom: 40 }}>
                                    <h2 className="text-white">Black Friday VPS</h2>
                                    <button type="button" className="cursor-pointer" onClick={() => setShowVPS(prev => !prev)}>
                                        {showVPS ? <FaAngleUp size={30} color="white" /> : <FaAngleDown size={30} color="white" />}
                                    </button>
                                </div>

                                <div className="d-flex flex-row align-items-start gap-4">
                                    <img src={assetPrefix + "/skin/theme/iconVPS.png"} alt="vps" mod style={{ width: 150, height: 150 }} />
                                    <div>
                                        <div className="fw-bold text-white mb-3">
                                            VPS Platinum Hiệu Năng Cao Giá Chỉ Từ 49K/Tháng
                                        </div>
                                        <span className="text-white small">
                                            Các gói Black Friday VPS mang đến hiệu năng vượt trội với CPU Intel Platinum Gen 2, ổ cứng NVMe U.2 siêu nhanh, 1 IPv4 riêng, băng thông không giới hạn và chính sách gia hạn không đổi giá – tối ưu cho mọi nhu cầu vận hành.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {showVPS && productVPS.map((product, index) => {
                            const forceBiennially = product?.name === 'BF25 - HOST - POWER PLATINUM';
                            const isAnnualUnavailable = product?.pricing?.VND?.annually === -1;
                            const useBiennially = forceBiennially || isAnnualUnavailable;
                            const displayPrice = useBiennially ? product?.pricing?.VND?.biennially : product?.pricing?.VND?.annually;
                            const durationLabel = useBiennially ? "/2 năm" : "/1 năm";
                            return (
                                <div className="col-md-4 col-sm-6 mb-4" key={index} >
                                    <div className="block ">
                                        {product?.name === 'BF25 - HOST - POWER PLATINUM' && (
                                            <div className="ribbon ribbon-top-left">
                                                <span>Best Seller</span>
                                            </div>
                                        )}
                                        <div className="tag">
                                            <span>Hot Deal</span>
                                        </div>
                                        <h3 className="tt">
                                            <span>{product.name}</span>
                                        </h3>

                                        <div className="price">
                                            <span className="price-origin">
                                                {numberFormat(displayPrice)}
                                            </span>
                                            <span className="txt-small">{durationLabel}</span>
                                        </div>
                                        <a
                                            className="btn btn-custom-primary rounded-pill"
                                            href={product.product_url}
                                            rel="nofollow"
                                        >
                                            Đăng ký ngay
                                        </a>
                                        <FeatureList description={product.description} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="row">
                        <div className="w-100" style={{ paddingLeft: 20, paddingRight: 20 }}>
                            <div style={{ backgroundColor: "#0060f7", marginBottom: 12, borderRadius: 20 }} className="p-4 px-5">
                                <div className="d-flex justify-content-between align-items-center" style={{ marginBottom: 40 }}>
                                    <h2 className="text-white">Black Friday Cloud Server</h2>
                                    <button type="button" className="cursor-pointer" onClick={() => setShowCloud(prev => !prev)}>
                                        {showCloud ? <FaAngleUp size={30} color="white" /> : <FaAngleDown size={30} color="white" />}
                                    </button>
                                </div>
                                <div className="d-flex flex-row align-items-start gap-4">
                                    <img src={assetPrefix + "/skin/theme/iconCloud.png"} alt="cloud" style={{ width: 150, height: 150 }} />
                                    <div>
                                        <div className="fw-bold text-white mb-3">
                                            Cloud AMD Siêu Mạnh Mẽ Giá Chỉ Từ 75K/Tháng
                                        </div>
                                        <span className="text-white small">
                                            Các gói Black Friday Cloud Server sử dụng CPU AMD EPYC Gen 3 mạnh mẽ, kết hợp NVMe U.2 tốc độ cao, băng thông không giới hạn và gia hạn không đổi giá, mang lại hiệu năng ổn định cho mọi nhu cầu doanh nghiệp.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>


                        {showCloud && productClound.map((product, index) => {
                            const forceBiennially = product?.name === 'BF25 - HOST - POWER PLATINUM';
                            const isAnnualUnavailable = product?.pricing?.VND?.annually === -1;
                            const useBiennially = forceBiennially || isAnnualUnavailable;
                            const displayPrice = useBiennially ? product?.pricing?.VND?.biennially : product?.pricing?.VND?.annually;
                            const durationLabel = useBiennially ? "/2 năm" : "/1 năm";

                            return (
                                <div className="col-md-4 col-sm-6 mb-4" key={index}>
                                    <div className="block">
                                        {forceBiennially && (
                                            <div className="ribbon ribbon-top-left">
                                                <span>Best Seller</span>
                                            </div>
                                        )}

                                        <div className="tag">
                                            <span>Hot Deal</span>
                                        </div>

                                        <h3 className="tt">
                                            <span>{product.name}</span>
                                        </h3>

                                        <div className="price">
                                            <span className="price-origin">{numberFormat(displayPrice)}</span>
                                            <span className="txt-small">{durationLabel}</span>
                                        </div>

                                        <a
                                            className="btn btn-custom-primary rounded-pill"
                                            href={product.product_url}
                                            rel="nofollow"
                                        >
                                            Đăng ký ngay
                                        </a>

                                        <FeatureList description={product.description} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>



                    <div className="row">
                        <div className="w-100" style={{ paddingLeft: 20, paddingRight: 20 }}>
                            <div style={{ backgroundColor: "#0060f7", marginBottom: 12, borderRadius: 20 }} className="p-4 px-5">
                                <div className="d-flex justify-content-between align-items-center" style={{ marginBottom: 40 }}>
                                    <h2 className="text-white">Black Friday Hosting</h2>
                                    <button type="button" className="cursor-pointer" onClick={() => setShowHosting(prev => !prev)}>
                                        {showHosting ? <FaAngleUp size={30} color="white" /> : <FaAngleDown size={30} color="white" />}
                                    </button>
                                </div>

                                <div className="d-flex flex-row align-items-start gap-4">
                                    <img src={assetPrefix + "/skin/theme/iconHosting.png"} alt="hosting" style={{ width: 170, height: 180 }} />
                                    <div>
                                        <div className="fw-bold text-white mb-3">
                                            Hosting Platinum Tốc Độ Cao Giá Chỉ Từ 24K/Tháng
                                        </div>
                                        <span className="text-white small">
                                            Các gói Black Friday Hosting sử dụng CPU Intel Platinum và NVMe U.2 tốc độ cao, tích hợp LiteSpeed Web Server, 10 addon domains, miễn phí SSL, băng thông không giới hạn, port 10Gbps và chính sách gia hạn giữ nguyên giá.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {showHosting && productHosting.map((product, index) => {
                            const forceBiennially = product?.name === 'BF25 - HOST - POWER PLATINUM';
                            const isAnnualUnavailable = product?.pricing?.VND?.annually === -1;
                            const useBiennially = forceBiennially || isAnnualUnavailable;
                            const displayPrice = useBiennially ? product?.pricing?.VND?.biennially : product?.pricing?.VND?.annually;
                            const durationLabel = useBiennially ? "/2 năm" : "/1 năm";
                            return (
                                <div className="col-md-4 col-sm-6 mb-4" key={index} >
                                    <div className="block ">
                                        {product?.name === 'BF25 - HOST - POWER PLATINUM' && (
                                            <div className="ribbon ribbon-top-left">
                                                <span>Best Seller</span>
                                            </div>
                                        )}
                                        <div className="tag">
                                            <span>Hot Deal</span>
                                        </div>
                                        <h3 className="tt">
                                            <span>{product.name}</span>
                                        </h3>

                                        <div className="price">
                                            <span className="price-origin">
                                                {numberFormat(displayPrice)}
                                            </span>
                                            <span className="txt-small">
                                                {durationLabel}
                                            </span>
                                        </div>
                                        <a
                                            className="btn btn-custom-primary rounded-pill"
                                            href={product.product_url}
                                            rel="nofollow"
                                        >
                                            Đăng ký ngay
                                        </a>
                                        <FeatureList description={product.description} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </Swiper>
            </div >
        </div >

    );
};

// Component to manage features with "View More"
const FeatureList = ({ description }) => {
    const features = description.split("\r\n");
    const [showAll, setShowAll] = useState(false);

    return (
        <div>
            <ul className="list-featured">
                {features.slice(0, showAll ? features.length : 6).map((feature, i) => (
                    <li key={i}>
                        <span>
                            <strong dangerouslySetInnerHTML={{ __html: feature }}></strong>
                        </span>
                    </li>
                ))}
            </ul>
            {features.length > 6 && (
                <a className="load-more btn-load-list" onClick={() => setShowAll(!showAll)}>
                    <span>{showAll ? "Thu gọn" : "Xem thêm"} <i className="fa fa-angle-down"></i>
                    </span>
                </a>
                // <button
                //   className="btn btn-secondary mt-2"
                //   onClick={() => setShowAll(!showAll)}
                // >
                //   {showAll ? "Thu gọn" : "Xem thêm"}
                // </button>
            )}
        </div>
    );
};

export default Price;