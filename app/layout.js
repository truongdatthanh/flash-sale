// app/layout.js
import Script from "next/script";

import { Plus_Jakarta_Sans } from "next/font/google";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
    <head>
      <script
          id="1"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              "name": "Black Friday – Săn Sale Hosting/VPS/Cloud Server Đến 99%",
              "image": "https://interdata.vn/blackfriday/css/skin/theme/bg-hosting.png",
              "description": "Siêu khuyến mãi Black Friday 2024: InterData giảm giá Hosting – VPS – Cloud Server đến 99%. Săn sale Hosting với giá cực rẻ [Chỉ 1K/Tháng].",
              "brand": {
                "@type": "Brand",
                "name": "InterData"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5",
                "bestRating": "5",
                "worstRating": "4.5",
                "ratingCount": "263"
              }
            }),
          }}
      />

      {/* Google Analytics (gtag.js) */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-BHY0XZSXPX"
        strategy="afterInteractive"
      />
      <Script
        id="ga-gtag"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-BHY0XZSXPX');
          `,
        }}
      />

      {/* Google Tag Manager */}
      <script
          id="2"
          dangerouslySetInnerHTML={{
            __html: `
            (function (w, d, s, l, i) {
              w[l] = w[l] || []; w[l].push({
                'gtm.start':
                  new Date().getTime(), event: 'gtm.js'
              }); var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src =
                  'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
            })(window, document, 'script', 'dataLayer', 'GTM-TM86FQT8');
              `,
          }}
      />

      <script
          id="facebook-pixel"
          dangerouslySetInnerHTML={{
            __html: `
             !function (f, b, e, v, n, t, s) {
              if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ?
                  n.callMethod.apply(n, arguments) : n.queue.push(arguments)
              };
              if (!f._fbq) f._fbq = n; n.push = n.loaded = !0; n.version = '2.0';
              n.queue = []; t = b.createElement(e); t.async = !0;
              t.src = v; s = b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t, s)
            }(window, document, 'script',
              'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '724288035081761');
            fbq('track', 'PageView');
              `,
          }}
      />
      <Script
          id="zaloChat"
          strategy="lazyOnload"
          src="https://sp.zalo.me/plugins/sdk.js"
      />
    </head>
    <body className={font.className} suppressHydrationWarning>
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TM86FQT8" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe>
        </noscript>
        {children}
      </body>
    </html>
  );
}
