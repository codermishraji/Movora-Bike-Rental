import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FaWhatsapp } from "react-icons/fa";

import brand1 from "../../assets/brand2.png";
import brand2 from "../../assets/brand3.png";
import brand3 from "../../assets/brand4.png";
import brand4 from "../../assets/brand5.png";
import brand5 from "../../assets/brand6.png";
import brand6 from "../../assets/brand7.png";
import brand7 from "../../assets/brand1.png";
import newsbike1 from "../../assets/bike2.jpg";

const Footer = () => {
  return (
    <>
      <div className="footer-banner  text-white lg:px-[12%] px-[8%] py-[150px]"
       style={{
                backgroundImage: `url(${newsbike1})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}>
        <div className="footer-banner-content  text-white realative">
          <p className="uppercase text-sm tracking-[5px] text-[#f5b754] mb-2">
            Rent your bike
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3 text-white font-bricolage">
            Interested In Renting?
          </h2>
          <p className="py-3">Don't hesitate and ssend us a message</p>
          <div className="footer-banner-button mt-5 text-black flex flex-col sm:flex-row gap-3">
            <button className="btn btn-custom bg-[#f5b754] py-4 px-14 text-lg font-bricolage rounded-full flex items-center hover:translate-y-[-10px] hover:bg-white transition duration-300">
              Rent Now
              <i className="ri-arrow-right-up-line text-2xl pl-2"></i>
            </button>
            <button className="btn btn-custom bg-[#f5b754] py-4 px-14 text-lg font-bricolage rounded-full flex items-center hover:translate-y-[-10px] hover:bg-white transition duration-300">
              <FaWhatsapp className="text-green-500 text-2xl" />
              Whatsapp
            </button>
          </div>
        </div>
      </div>
      <div className="footer-brands bg-black w-full lg:px-[8%] px-[10%] py-[70px]">
        <Swiper
          spaceBetween={0}
          slidesPerView={7}
          loop={true}
          autoplay={true}
          className="footer-brands-swiper"
          breakpoints={{
            1399: {
              slidesPerView: 7,
            },
            767: {
              slidesPerView: 6,
            },
            575: {
              slidesPerView: 5,
            },
            0: {
              slidesPerView: 4,
            },
          }}
        >
          <SwiperSlide>
            <div className="brand-image h-[150px] w-[150px] group overflow-hidden transition">
              <img
                src={brand1}
                alt="brand-image"
                className="w-full h-full gap-2 object-cover filter grayscale-0 group-hover:grayscale transition duration-300"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="brand-image h-[150px] w-[160px] group overflow-hidden transition">
              <img
                src={brand2}
                alt="brand-image"
                className="w-full h-full object-cover filter grayscale-0 group-hover:grayscale transition duration-300"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="brand-image h-[150px] w-[160px] group overflow-hidden transition">
              <img
                src={brand3}
                alt="brand-image"
                className="w-full h-full object-cover filter grayscale-0 group-hover:grayscale transition duration-300"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="brand-image h-[150px] w-[160px] group overflow-hidden transition">
              <img
                src={brand4}
                alt="brand-image"
                className="w-full h-full object-cover filter grayscale-0 group-hover:grayscale transition duration-300"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="brand-image h-[150px] w-[160px] group overflow-hidden transition">
              <img
                src={brand5}
                alt="brand-image"
                className="w-full h-full object-cover filter grayscale-0 group-hover:grayscale transition duration-300"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="brand-image h-[150px] w-[160px] group overflow-hidden transition">
              <img
                src={brand6}
                alt="brand-image"
                className="w-full h-full object-cover filter grayscale-0 group-hover:grayscale transition duration-300"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="brand-image gap-5 h-[150px] w-[160px] group overflow-hidden transition">
              <img
                src={brand7}
                alt="brand-image"
                className="w-full h-full object-cover filter grayscale-0 group-hover:grayscale transition duration-300"
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      <footer className="text-white bg-black lg:px-[12%] px-[8%] pt-16 flex justify-center items-center flex-col">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 border border-[#222] w-full">
          <div className="flex items-center gap-4 p-6 border-r border-r-[#222]">
            <div className="bg-[#f5b754] text-black rounded-full w-12 h-12 flex items-center justify-center">
              <i className="ri-phone-line text-2xl"></i>
            </div>
            <div>
              <h5 className="font-semibold font-bricolage"> Call us</h5>
              <p>+91 8827707859</p>
            </div>
          </div>

          <div
            flex
            className="flex items-center gap-4 bg-[#1a1a1a] p-6 border-r border-r-[#222]"
          >
            <div className="bg-[#f5b754] text-black rounded-full w-12 h-12 flex items-center justify-center">
              <i className="ri-regular fa-envelope text-2xl"></i>
            </div>
            <div>
              <h5 className="font-semibold font-bricolage">Write to us</h5>
              <p>info@movora.com</p>
            </div>
          </div>

          <div
            flex
            className="flex items-center gap-4 bg-[#1a1a1a] p-6 border-r border-r-[#222]"
          >
            <div className="bg-[#f5b754] text-black rounded-full w-12 h-12 flex items-center justify-center">
              <i className="ri-regular fa-envelope text-2xl"></i>
            </div>
            <div>
              <h5 className="font-semibold font-bricolage">Address</h5>
              <p>Bharahut Nagar Satna (M.P) </p>
            </div>
          </div>
        </div>

        <div className="border-b border-[#222] pb-10 w-full text-white px-4 md:px-0">
          <div className="flex flex-col md:flex-row md:space-x-10 space-y-0">
            <div className="flex">
              <div className=" font-bold text-white mb-1">
                <a href="/" className="text-4xl font-bold logo font-bricolage">
                  Mo<span>vora</span>
                </a>

                <p className="text--[#999] mb-3 md:w-[50%] w-full">
                  Rent a Bike imperdiet ssapien porttito the bibenum ellentensue
                  the commodo erat nesuen.
                </p>
                <div className="flex gap-4">
                  <a
                    href="/"
                    className="border border-[#f5b754] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#f5b754] hover:text-black transition-colors duration-300"
                  >
                    <i className="fa-brand fa-facebook-f"></i>
                  </a>

                  <a
                    href="/"
                    className="border border-[#f5b754] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#f5b754] hover:text-black transition-colors duration-300"
                  >
                    <i className="fa-brands fa-x-twiter"></i>
                  </a>

                  <a
                    href="/"
                    className="border border-[#f5b754] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#f5b754] hover:text-black transition-colors duration-300"
                  >
                    <i className="fa-brands fa-tiktok"></i>
                  </a>

                  <a
                    href="/"
                    className="border border-[#f5b754] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#f5b754] hover:text-black transition-colors duration-300"
                  >
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </div>
              </div>
              <div className="flex-1">
                <h4 classname="text-1xl font-semibold font-bricolage mb-4">
                  {" "}
                  Quick Links
                </h4>
                <ul className="space-y-1 text-white footer-menu relative">
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#f5b754] relative ps-5 transition duration-300"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#f5b754] relative ps-5 transition duration-300"
                    >
                      Bikes
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#f5b754] relative ps-5 transition duration-300"
                    >
                      Bike Type
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#f5b754] relative ps-5 transition duration-300"
                    >
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-[#f5b754] relative ps-5 transition duration-300"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex-1">
                <h4 className="text-3xl font-semibold font-bricolage mb-3">
                  Subscribe
                </h4>
                <p className="text-white  text-2xl mb-4 text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo
                  quo dolor, ratione consequatur qui iusto maiores eaque vitae
                  iure explicabo quisquam distinctio culpa laboriosam harum
                  aliquam magni natus sit id.
                </p>
                <div className="flex items-center border border-[#f5b754] rounded-full px-4 py-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="bg-transparent outline-none text-white placeholder:text-[#aaa] flex-1"
                  />
                  <button className="bg-[#f5b754] text-black rounded-ful w-10 h-10 flex items-center justify-center">
                    <i className="ri-arrow-right-up-line"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-[#999] text-center text-base relative py-6">
          <p className="font-bricolage">
            2025 <span className="text-white">K2info.com</span>. All rights
            reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
