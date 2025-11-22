import React from 'react';

const Deal = () => {
  return (
    <>
      <section className="block-bg bg-deal">
        <div className="container">
          <div className="list-bannerSaleUp row row-cols-1 row-cols-md-2 row-cols-lg-3">
            <div className="col wow  fadeInUp" data-wow-delay="0.2s">
              <div className="block">
                <a className="absolute" aria-label="Hosting Sale" href="#hosting"></a>
                <div 
                  className="overlay" 
                  style={{ backgroundImage: "url('skin/theme/bg-deal.png')" }}
                ></div>
                <div className="tag">
                  <span>UP TO 99%</span>
                </div>
                <div className="info">
                  <h3 className="title">
                    <div className="tt tt-border-gradient text-uppercase tt-stroke-sm" data-title="Săn deal">
                      Săn deal
                    </div>
                    <div className="tt-md tt-border-gradient text-uppercase tt-stroke-sm" data-title="HOSTING">
                      HOSTING
                    </div>
                  </h3>
                </div>
              </div>
            </div>
            
            {/* Khối giảm giá VPS */}
            <div className="col wow fadeInUp" data-wow-delay="0.3s">
              <div className="block">
                <a className="absolute" aria-label="VPS Sale" href="#vps"></a>
                <div 
                  className="overlay" 
                  style={{ backgroundImage: "url('skin/theme/bg-deal01.png')" }}
                ></div>
                <div className="tag">
                  <span>UP TO 88%</span>
                </div>
                <div className="info">
                  <h3 className="title">
                    <div className="tt tt-border-gradient text-uppercase tt-stroke-sm" data-title="Săn deal">
                      Săn deal
                    </div>
                    <div className="tt-md tt-border-gradient text-uppercase tt-stroke-sm" data-title="VPS">
                      VPS
                    </div>
                  </h3>
                </div>
              </div>
            </div>
            
            {/* Khối giảm giá CLOUD SERVER */}
            <div className="col  wow fadeInUp" data-wow-delay="0.4s">
              <div className="block">
                <a className="absolute" aria-label="Cloud Server Sale" href="#cloudserver"></a>
                <div 
                  className="overlay" 
                  style={{ backgroundImage: "url('skin/theme/bg-deal02.png')" }}
                ></div>
                <div className="tag">
                  <span>UP TO 66%</span>
                </div>
                <div className="info">
                  <h3 className="title">
                    <div className="tt tt-border-gradient text-uppercase tt-stroke-sm" data-title="Săn deal">
                      Săn deal
                    </div>
                    <div className="tt-md tt-border-gradient text-uppercase tt-stroke-sm" data-title="CLOUD SERVER">
                      CLOUD SERVER
                    </div>
                  </h3>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Deal;
