import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Pagination, Autoplay } from "swiper/modules";
import { BsArrowUpRight } from "react-icons/bs";
import "swiper/css/pagination";
import "bootstrap-icons/font/bootstrap-icons.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import about from "../assets/about.jpg";
import bikeType1 from "../assets/gixxer.jpg";
import bikeType2 from "../assets/raider.jpg";
import bikeType3 from "../assets/r15.jpg";
import bikeType4 from "../assets/splendor.jpg";
import bikeType5 from "../assets/activa.jpg";
import bikeType6 from "../assets/bullet.jpg";
import bikeType7 from "../assets/tvsapache.jpg";
import newsbike1 from "../assets/bike1.jpg";

import sup1 from "../assets/sup1.jpg";
import sup2 from "../assets/sup2.jpg";
import sup3 from "../assets/sup3.jpg";
import sup4 from "../assets/sup4.jpg";
import sup5 from "../assets/sup5.jpg";
import sup6 from "../assets/sup6.jpg";

const About = () => {
  const [pickUpDate, setPickUpDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);
  const datePickerRef = useRef(null);
  const returnPickerRef = useRef(null);

  const openCalender = () => datePickerRef.current?.setFocus();
  const openreturnCalender = () => returnPickerRef.current?.setFocus();

  // ✅ FIX: Team Members array properly defined
 const teamMembers = [
    { id: 1, name: "Abhilasha Mishra", role: "Founder & CEO", image: sup1 },
    { id: 2, name: "Yashasvi Shukla", role: "Marketing Head", image: sup2 },
    { id: 3, name: "Sonam Singh", role: "Operations Manager", image: sup3 },
    { id: 4, name: "Shushmita Singh", role: "Customer Support Executive", image: sup4 },
    { id: 5, name: "Sagar Pandey", role: "Operations Manager", image: sup5 },
    { id: 6, name: "Ayush Dwivedi", role: "Maintenance Head", image: sup6 },
  ];

  return (
    <>
      {/* PAGE BANNER */}
      <div
        className="h-full w-full"
        style={{
          backgroundImage: `url(${newsbike1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="banner-section about-banner-section flex justify-center items-center py-[370px]">
          <div className="banner-section-content text-center z-15">
            <h6 className="uppercase">-Rentax </h6>
            <h1 className="text-5xl font-semibold font-bricolage text-[#f5b754]">
              <span className="text-white font-bricolage">About</span> Us
            </h1>
          </div>
        </div>

        {/* ABOUT SECTION */}
        <div className="about text-white bg-[#1f1f1f] lg:px-[10%] px-[8%] py-[80px]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase font-bold tracking-widest text-[#f5b754]">
                Movora
              </p>
              <h2 className="text-3xl md:text-4xl font-bold font-bricolage">
                We Are more than <br />
                <span className="text-[#f5b754] font-bricolage">
                  A bike Rental Company
                </span>
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Welcome to our premium Bike Rental service! We provide a wide
                range of stylish and well-maintained bikes and scooters to make
                your journey smooth, affordable, and memorable. Whether you need
                a comfortable scooter for city rides, a powerful bike for long
                trips, or a stylish sports bike for a weekend adventure, we’ve
                got it all covered.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#222] flex items-center justify-center text-[#f5b754]">
                    <i className="ri-check-double-line"></i>
                  </div>
                  <span className="text-white">Sports and Luxury Bike</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#222] flex items-center justify-center text-[#f5b754]">
                    <i className="ri-check-double-line"></i>
                  </div>
                  <span className="text-white">Economy Bike</span>
                </div>

                <button className="bg-[#f5b754] text-black px-16 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-white transition">
                  Read More
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>

            <div className="relative">
              <img src={about} alt="About" className="rounded-2xl h-110" />
            </div>
          </div>
        </div>
      </div>

       {/* ---------- Teams Section ---------- */}
      <section className="bg-[#121212] text-white py-20 font-sans">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-[#f5b754] text-sm uppercase tracking-[5px] mb-2">
            - Meet Our Team
          </h2>
          <h1 className="text-4xl md:text-5xl font-bold mb-12">
            Our Professionals
          </h1>

          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={40}
            loop={true}
            breakpoints={{
              1400: { slidesPerView: 3 },
              1024: { slidesPerView: 2 },
              640: { slidesPerView: 1 },
            }}
          >
            {teamMembers.map((member) => (
              <SwiperSlide key={member.id}>
                <div className="relative group bg-[#1f1f1f] rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:scale-[1.03]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:opacity-80 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center">
                    <h3 className="text-xl text-[#FF0000] font-semibold">{member.name}</h3>
                    <p className="text-[#f5b754]">{member.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
};

export default About;
