
import Header from "@/components/Header";
import "./globals.css";
import Hero from "@/components/Hero";
import Price from "@/components/Price";
// import Gift from "@/components/Gift";

import Deal from "@/components/Deal";
import Flashsale from "@/components/Flashsale";
import Hosting from "@/components/Hosting";
import Vps from "@/components/Vps";
import Cloud from "@/components/Cloud";
import Promotion from "@/components/Promotion";
import Feedback from "@/components/Feedback";
import Partners from "@/components/Partners";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import axios from 'axios';
import HotDeal from '@/components/HotDeal'
import Chat from "@/components/Chat";

// export const metadata = {
//   title: "Black Friday – Săn Sale Hosting/VPS/Cloud Server Đến 99%",
//   description:
//     "Siêu khuyến mãi Black Friday 2025 - Hosting giảm 99% - VPS giảm 88% - Cloud Server giảm 68% - Săn sale Hosting cực rẻ chỉ từ 3K/Tháng.",
//   viewport: "width=device-width, initial-scale=1, shrink-to-fit=no",
//   robots: "index, follow",
//   icons: {
//     icon: "skin/favicon-interdata.png",
//   },

//   canonical: "https://interdata.vn/blackfriday/",
// };

export const metadata = {
  title: "Black Friday – Săn Sale Hosting/VPS/Cloud Server Đến 99%",
  description:
    "Siêu khuyến mãi Black Friday 2025 - Hosting giảm 99% - VPS giảm 88% - Cloud Server giảm 68% - Săn sale Hosting cực rẻ chỉ từ 3K/Tháng.",
  robots: "index, follow",
  icons: {
    icon: "skin/favicon-interdata.png",
    shortcut:
      "skin/favicon-interdata.png",
    apple:
      "skin/favicon-interdata.png",
    other: {
      rel: "skin/favicon-interdata.png",
      url: "skin/favicon-interdata.png",
    },
  },
  metadataBase: new URL("https://interdata.vn"),
  alternates: {
    canonical: "https://interdata.vn/blackfriday/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://interdata.vn/blackfriday",
    title: "Black Friday – Săn Sale Hosting/VPS/Cloud Server Đến 99%",
    description:
      "Siêu khuyến mãi Black Friday 2025 - Hosting giảm 99% - VPS giảm 88% - Cloud Server giảm 68% - Săn sale Hosting cực rẻ chỉ từ 3K/Tháng.",
    images: [
      {
        url: "https://interdata.vn/assets/promotions/Black-Friday-2025.jpg",
        width: 1200,
        height: 630,
        alt: "Black Friday – Săn Sale Hosting/VPS/Cloud Server Đến 99%",
      },
    ],
  },
};

export default async function Component() {
  const prices = await axios
    .get("https://support.interdata.vn/packages.php?gid=83&module")
    .then((res) => res.data)
    .catch((error) => {
      console.error("Error fetching prices:", error);
      return [];
    });
  return (
    <>
      <div className="wrapper home-page" id="home-page">
        <Header />
        <Hero />

        {/* <Script src="/js/extension.min.js" strategy="beforeInteractive" /> */}
        <main className="mainer">
          <section className="block-bg bg-hotdeal">
            {/* <HotDeal /> */}
            {/*<hr/>*/}

            <Price products={prices.products} />
          </section>

          {/* <Deal /> */}
          <Flashsale />
          {/* <Hosting />
          <Vps />
          <Cloud /> */}
          {/* <Promotion /> */}
          <Feedback />
          <Partners />
          <Faq />
          <Chat />
        </main>
        <Footer />
      </div >

    </>
  )
}