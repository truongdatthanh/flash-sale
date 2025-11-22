
"use client";
import React from 'react';


const Promotion = () => {

return (
    <>
     <div className="container bg-promotion">
          <div className="row gx-5 gy-4 gy-xl-4 align-items-center">
            <div className="col-xl-4  wow fadeInDown">
              <div className="title-box">
                <div className="tt-ss tt-md tt-border-gradient text-normal mb-3" data-title="Chương trình gia hạn">
                  Chương trình gia hạn
                </div>
              </div>
              <p className="desc opacity-75 text-white mb-45  wow fadeIn">
                Lưu ý: Liên hệ phòng kế toán thông qua Ticket để nhận ưu đãi.
              </p>
            </div>
            <div className="col-xl-8">
              <div className="row list-promotion">
                <div className="col  wow fadeInUp">
                  <div className="block">
                    <a className="absolute" alt="" title="" href="https://support.interdata.vn/submitticket.php"
                      target="_blank" rel="nofollow"></a>
                    <div className="info">
                      <h3 className="tt">Giảm 40%</h3>
                      <div className="desc">
                        Nhận ưu đãi ngay
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
);
}
export default Promotion;