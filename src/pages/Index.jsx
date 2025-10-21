import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Pagination } from "swiper/modules";
import { BsArrowUpRight } from "react-icons/bs";
import "swiper/css/pagination";

import "bootstrap-icons/font/bootstrap-icons.css";

import { Autoplay } from "swiper/modules";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import about from "../assets/about.jpg";
import BikeData from "../json/Bike.json";

import bikeType1 from "../assets/gixxer.jpg";
import bikeType2 from "../assets/raider.jpg";
import bikeType3 from "../assets/r15.jpg";
import bikeType4 from "../assets/splendor.jpg";
import bikeType5 from "../assets/activa.jpg";
import bikeType6 from "../assets/bullet.jpg";
import bikeType7 from "../assets/tvsapache.jpg";

import test1 from "../assets/test1.jpg";
import test2 from "../assets/test2.jpg";
import test3 from "../assets/test3.jpg";
import test4 from "../assets/test4.jpg";

import newsbike1 from "../assets/bike1.jpg";
import newsbike2 from "../assets/bike2.jpg";
import newsbike3 from "../assets/bike3.jpg";
import newsbike4 from "../assets/bike4.jpg";


const Index = () => {
  const [pickUpDate, setPickUpDate] = useState(null);
  const datePickerRef = useRef(null);

  const openCalender = () => {
    if (datePickerRef.current) {
      datePickerRef.current.setFocus();
    }
  };

  const [returnDate, setReturnDate] = useState(null);
  const returnPickerRef = useRef(null);

  const openreturnCalender = () => {
    if (returnPickerRef.current) {
      returnPickerRef.current.setFocus();
    }
  };

  return (
    <>
      {/* Hero */}
      <div className="hero w-[100%] h-[100vh]">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          autoplay={{
            delay: 2000,
          }}
          speed={1500}
          className="hero-swiper w-full h-full"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div
              className="hero-slide hero-slide1 w-full h-full flex items-center px-[12%]"
              style={{
                backgroundImage: `url(${newsbike1})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="hero-content text-white">
                <span className="font-bricolage text-1xl uppercase tracking-widest">
                  Premium
                </span>
                <h1 className="font-bricolage text-9xl hero-title my-3">
                  Rental Bike
                </h1>
                <p className="my-2 text-2xl font-bricolage hero-subtitle text-gray-300">
                  You Can Rent any of our Stylish Bikes.
                </p>
                <p className="my-7 w-[60%] hero-pere text-gray-300">
                  Experience premium Bike rentals with comfort, style, and
                  affordability - perfect for road trip
                </p>
                <div className="hero-btns flex gap-4 mt-8">
                  <button className="default-btn bg-[#f5b754] transition-all hover:bg-white hover:text-black px-7 py-5 font-bricolage rounded-full transform hover:-translate-y-1">
                    View More &nbsp;
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                  <button className="default-btn border px-7 py-5 font-bricolage rounded-full translate-all hover:bg-[#f5b754] hover:border-transparent hover:-translate-y-1">
                    Rent Now
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div
              className="hero-slide hero-slide2 w-full h-full flex items-center px-[12%]"
              style={{
                backgroundImage: `url(${newsbike2})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="hero-content text-white">
                <span className="font-bricolage text-1xl uppercase tracking-widest">
                  Premium
                </span>
                <h1 className="font-bricolage text-9xl hero-title my-3">
                  Rental Bike
                </h1>
                <p className="my-2 text-2xl font-bricolage hero-subtitle text-gray-300">
                  You Can Rent any of our Stylish Bikes.
                </p>
                <p className="my-7 w-[60%] hero-pere text-gray-300">
                  Experience premium Bike rentals with comfort, style, and
                  affordability - perfect for road trip
                </p>
                <div className="hero-btns flex gap-4 mt-8">
                  <button className="default-btn bg-[#f5b754] transition-all hover:bg-white hover:text-black px-7 py-5 font-bricolage rounded-full transform hover:-translate-y-1">
                    View More &nbsp;
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                  <button className="default-btn border px-7 py-5 font-bricolage rounded-full translate-all hover:bg-[#f5b754] hover:border-transparent hover:-translate-y-1">
                    Rent Now
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div
              className="hero-slide hero-slide3 w-full h-full flex items-center px-[12%]"
              style={{
                backgroundImage: `url(${newsbike3})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="hero-content text-white">
                <span className="font-bricolage text-1xl uppercase tracking-widest">
                  Premium
                </span>
                <h1 className="font-bricolage text-9xl hero-title my-3">
                  Rental Bike
                </h1>
                <p className="my-2 text-2xl font-bricolage hero-subtitle text-gray-300">
                  You Can Rent any of our Stylish Bikes.
                </p>
                <p className="my-7 w-[60%] hero-pere text-gray-300">
                  Experience premium Bike rentals with comfort, style, and
                  affordability - perfect for road trip
                </p>
                <div className="hero-btns flex gap-4 mt-8">
                  <button className="default-btn bg-[#f5b754] transition-all hover:bg-white hover:text-black px-7 py-5 font-bricolage rounded-full transform hover:-translate-y-1">
                    View More &nbsp;
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                  <button className="default-btn border px-7 py-5 font-bricolage rounded-full translate-all hover:bg-[#f5b754] hover:border-transparent hover:-translate-y-1">
                    Rent Now
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="hero-slide hero-slide3 w-full h-full flex items-center px-[12%]"
              style={{
                backgroundImage: `url(${newsbike4})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="hero-content text-white">
                <span className="font-bricolage text-1xl uppercase tracking-widest">
                  Premium
                </span>
                <h1 className="font-bricolage text-9xl hero-title my-3">
                  Rental Bike
                </h1>
                <p className="my-2 text-2xl font-bricolage hero-subtitle text-gray-300">
                  You Can Rent any of our Stylish Bikes.
                </p>
                <p className="my-7 w-[60%] hero-pere text-gray-300">
                  Experience premium Bike rentals with comfort, style, and
                  affordability - perfect for road trip
                </p>
                <div className="hero-btns flex gap-4 mt-8">
                  <button className="default-btn bg-[#f5b754] transition-all hover:bg-white hover:text-black px-7 py-5 font-bricolage rounded-full transform hover:-translate-y-1">
                    View More &nbsp;
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                  <button className="default-btn border px-7 py-5 font-bricolage rounded-full translate-all hover:bg-[#f5b754] hover:border-transparent hover:-translate-y-1">
                    Rent Now
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* Book Option */}
        <div className="book-option bg-[#1f1f1f] text-white w-[90%] max-w-[1200px] mx-auto mt-[-50px] rounded-3xl px-6 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 shadow-lg z-50 absolute bottom-[0%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
          {/* Bike type */}
          <div className="relative w-full lg:w-auto px-4 py-3 group border-r border-gray-600">
            <button className="flex items-center gap-2 w-full justify-between text-gray-400">
              Choose Bike
              <i className="ri-arrow-down-s-line text-yellow-500"></i>
            </button>

            <div className="absolute top-[110%] left-0 w-48 bg-[#1f1f1f] border border-yellow-500 rounded-sm shadow-md opacity-0 scale-95 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:visible transition-all duration-300 ease-out z-50">
              <ul className="divide-y divide-gray-700">
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  TVS Riader
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Suziki Gixxer SF
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Yamaha R15 V4
                </li>

                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Hero Splendor Plus
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Honda Activa 6G
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Royal Enfield Classic 350
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Yamaha R15 V4
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  TVS Apache RTR 160
                </li>
              </ul>
            </div>
          </div>
          {/* Pick location */}
          <div className="relative w-full lg:w-auto px-4 py-3 group border-r border-gray-600">
            <button className="flex items-center gap-2 w-full justify-between text-gray-400">
              Pick Up Location
              <i className="ri-arrow-down-s-line text-yellow-500"></i>
            </button>

            <div className="absolute top-[110%] left-0 w-48 bg-[#1f1f1f] border border-yellow-500 rounded-sm shadow-md opacity-0 scale-95 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:visible transition-all duration-300 ease-out z-50">
              <ul className="divide-y divide-gray-700">
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Indore
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Ujjain
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Dewas
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Omkareshwar
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Mhow
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Pithampur
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Sheore
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Bhopal
                </li>
              </ul>
            </div>
          </div>

          {/* Pick Up Date */}
          <div
            className="relative w-full lg:w-auto px-4 py-3 flex items-center border-r border-gray-600"
            onClick={openCalender}
          >
            <DatePicker
              selected={pickUpDate}
              onChange={(date) => setPickUpDate(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText="Pick Up Date"
              ref={datePickerRef}
              className={`bg-[#1f1f1f] text-white outline-none cursor-pointer w-full ${
                !pickUpDate ? "text-gray-400" : ""
              }`}
              calendarClassName="dark-datepicker"
              popperPlacement="bottom-start"
            />
            <i className="ri-calendar-line text-yellow-500 pointer-events-none"></i>
          </div>

          {/* Drop location */}
          <div className="relative w-full lg:w-auto px-4 py-3 group border-r border-gray-600">
            <button className="flex items-center gap-2 w-full justify-between text-gray-400">
              Drop off Location
              <i className="ri-arrow-down-s-line text-yellow-500"></i>
            </button>

            <div className="absolute top-[110%] left-0 w-48 bg-[#1f1f1f] border border-yellow-500 rounded-sm shadow-md opacity-0 scale-95 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:visible transition-all duration-300 ease-out z-50">
              <ul className="divide-y divide-gray-700">
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Indore
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Ujjain
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Dewas
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Omkareshwar
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Mhow
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Pithampur
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Sheore
                </li>
                <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                  Bhopal
                </li>
              </ul>
            </div>
          </div>

          {/* Return Date */}
          <div
            className="relative w-full lg:w-auto px-4 py-3 flex items-center  border-gray-600"
            onClick={openreturnCalender}
          >
            <DatePicker
              selected={returnDate}
              onChange={(date) => setReturnDate(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText="Return Date"
              ref={returnPickerRef}
              className={`bg-[#1f1f1f] text-white outline-none cursor-pointer w-full ${
                !returnDate ? "text-gray-400" : ""
              }`}
              calendarClassName="dark-datepicker"
              popperPlacement="bottom-start"
            />
            <i className="ri-calendar-line text-yellow-500 pointer-events-none"></i>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="about text-white bg-[#1f1f1f] lg:px-[10%] px-[8%] py-[150px]">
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
              your journey smooth, affordable, and memorable. Whether you need a
              comfortable scooter for city rides, a powerful bike for long
              trips, or a stylish sports bike for a weekend adventure, we’ve got
              it all covered. All our vehicles are regularly serviced, safe, and
              ready to ride. Choose your favorite ride today and experience the
              freedom of the open road with comfort and style.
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

              <button className="bg-[#f5b754] text-black px-16 py-4 rounded-full font-medium flex items=center gap-2 hover:bg-white transition">
                Read More
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>
          <div className="relative">
            <img src={about} alt="About Image" className="rounded-2xl h-110" />
            <div className="about-item-curv section-item-curv">
              <i className="ri-play-line text-xl"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="banner my- lg:px-[12%] px-[8%] py-[150px]">
        <div className="banner-content text-center">
          <p className="uppercase font-bold tracking-widest text-[#f5b754]">
            Rent Now
          </p>
          <h2 className="text-3xl md:text-4xl font-bold font-bricolage">
            Book Auto Rental
          </h2>
          {/* Book Option */}
          <div className="book-option bg-[#1f1f1f] text-white w-[90%] max-w-[1200px] mx-auto mt-[-50px] rounded-3xl px-6 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 shadow-lg z-50 absolute bottom-[0%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
            {/* Bike type */}
            <div className="relative w-full lg:w-auto px-4 py-3 group border-r border-gray-600">
              <button className="flex items-center gap-2 w-full justify-between text-gray-400">
                Choose Bike
                <i className="ri-arrow-down-s-line text-yellow-500"></i>
              </button>

              <div className="absolute top-[110%] left-0 w-48 bg-[#1f1f1f] border border-yellow-500 rounded-sm shadow-md opacity-0 scale-95 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:visible transition-all duration-300 ease-out z-50">
                <ul className="divide-y divide-gray-700">
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    TVS Riader
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Suziki Gixxer SF
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Yamaha R15 V4
                  </li>

                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Hero Splendor Plus
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Honda Activa 6G
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Royal Enfield Classic 350
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Yamaha R15 V4
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    TVS Apache RTR 160
                  </li>
                </ul>
              </div>
            </div>
            {/* Pick location */}
            <div className="relative w-full lg:w-auto px-4 py-3 group border-r border-gray-600">
              <button className="flex items-center gap-2 w-full justify-between text-gray-400">
                Pick Up Location
                <i className="ri-arrow-down-s-line text-yellow-500"></i>
              </button>

              <div className="absolute top-[110%] left-0 w-48 bg-[#1f1f1f] border border-yellow-500 rounded-sm shadow-md opacity-0 scale-95 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:visible transition-all duration-300 ease-out z-50">
                <ul className="divide-y divide-gray-700">
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Indore
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Ujjain
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Dewas
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Omkareshwar
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Mhow
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Pithampur
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Sheore
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Bhopal
                  </li>
                </ul>
              </div>
            </div>

            {/* Pick Up Date */}
            <div
              className="relative w-full lg:w-auto px-4 py-3 flex items-center border-r border-gray-600"
              onClick={openCalender}
            >
              <DatePicker
                selected={pickUpDate}
                onChange={(date) => setPickUpDate(date)}
                dateFormat="dd/MM/yyyy"
                placeholderText="Pick Up Date"
                ref={datePickerRef}
                className={`bg-[#1f1f1f] text-white outline-none cursor-pointer w-full ${
                  !pickUpDate ? "text-gray-400" : ""
                }`}
                calendarClassName="dark-datepicker"
                popperPlacement="bottom-start"
              />
              <i className="ri-calendar-line text-yellow-500 pointer-events-none"></i>
            </div>

            {/* Drop location */}
            <div className="relative w-full lg:w-auto px-4 py-3 group border-r border-gray-600">
              <button className="flex items-center gap-2 w-full justify-between text-gray-400">
                Drop off Location
                <i className="ri-arrow-down-s-line text-yellow-500"></i>
              </button>

              <div className="absolute top-[110%] left-0 w-48 bg-[#1f1f1f] border border-yellow-500 rounded-sm shadow-md opacity-0 scale-95 invisible group-hover:opacity-100 group-hover:scale-100 group-hover:visible transition-all duration-300 ease-out z-50">
                <ul className="divide-y divide-gray-700">
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Indore
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Ujjain
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Dewas
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Omkareshwar
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Mhow
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Pithampur
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Sheore
                  </li>
                  <li className="px-4 py-2 hover:bg-[#f5b750] transition cursor-pointer">
                    Bhopal
                  </li>
                </ul>
              </div>
            </div>

            {/* Return Date */}
            <div
              className="relative w-full lg:w-auto px-4 py-3 flex items-center  border-gray-600"
              onClick={openreturnCalender}
            >
              <DatePicker
                selected={returnDate}
                onChange={(date) => setReturnDate(date)}
                dateFormat="dd/MM/yyyy"
                placeholderText="Return Date"
                ref={returnPickerRef}
                className={`bg-[#1f1f1f] text-white outline-none cursor-pointer w-full ${
                  !returnDate ? "text-gray-400" : ""
                }`}
                calendarClassName="dark-datepicker"
                popperPlacement="bottom-start"
              />
              <i className="ri-calendar-line text-yellow-500 pointer-events-none"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Luxury Bike */}
      <div className="luxury-bike text-white bg-[#1f1f1f] py-[100px]">
        <div className="text-center">
          <p className="uppercase font-bold tracking-widest text-[#f5b754] mb-2">
            Select Your Bike
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3 font-bricolage">
            Luxury{" "}
            <span className="text-[#f5b754] font-bricolage">Bike Fleet</span>
          </h2>
        </div>
        <Swiper
          modules={[Autoplay]}
          slidesPerView={2}
          spaceBetween={20}
          loop={true}
          centeredSlides={true}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          speed={1500}
          className="mt-[60px] custome-swiper"
        >
          {BikeData.map((bike) => (
            <SwiperSlide
              key={bike.id}
              className="transition-opacity duration-500"
            >
              <div className="bg-[#292929] rounded-2xl overflow-hidden">
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-full h-[280px] object-cover"
                />
                <div className="p-4">
                  <h3 className="text-2xl font-semibold text-white font-bricolage">
                    {bike.name}
                  </h3>

                  <div className="flex items-center gap-4 text-sm mt-3 text-gray-300">
                    <span>
                      <i className="text-[#f5b750] bi bi-wallet2"></i>
                      {bike.door ?? "-"}
                    </span>
                    <span>
                      <i className="text-[#f5b750] bi bi-person-gear"></i>
                      {bike.passenger ?? "-"}
                    </span>
                    <span>
                      <i className="text-[#f5b750] bi bi-diagram-3"></i>
                      {bike.transmission ?? "-"}
                    </span>
                    <span>
                      <i className="text-[#f5b750] bi bi-backpack"></i>
                      {bike.bags ?? "-"}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-between items-center">
                    <Link to={`/bike/${bike.id}`}>
                      <button className="bg-[#f5b754] text-black px-4 py-2 rounded-full text-sm hover:bg-[#f5b754]/90 transition">
                        Details
                      </button>
                    </Link>
                    <p className="text-[#f5b754] font-bold text-lg">
                      ₹{bike.price}
                      <span className="text-sm text-white">/day</span>
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* bike type */}
      <div className="bike-type bg-black lg:px-[12%] px-[8%] py-[150px] section-effect">
        <div className="text-center">
          <p className="uppercase text-sm tracking-widest text-[#f5b754] mb-2">
            {" "}
            Select your Bike{" "}
          </p>
          <h2 className="text-4xl text-white md:text-5xl font-bold mb-3 font-bricolage">
            Sport
            <span className="text-[#f5b754] font-bricolage">
              Bike Fleet
            </span>{" "}
          </h2>
        </div>
        <Swiper
          modules={[Autoplay, Pagination]}
          loop={true}
          spaceBetween={20}
          autoplay={{
            delay: 3000,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mt-[70px]"
        >
          <SwiperSlide>
            <div className="bike-type relative rounded-2xl overflow-hidden group shadow-md cursor-pointer">
              <img
                src={bikeType1}
                alt=""
                className="w-full h-72 object-cover z-[5]"
              />
              <h3 className="absolute top-4 left-4 text-white text-2xl font-semibold drop-shadow-md">
                Suziki Gixxer SF
              </h3>
              <div className="absolute z-[3]">
                <div className="curv">
                  <div className="section-item-curv bike-type-curv">
                    <BsArrowUpRight className="text-white text-" />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bike-type relative rounded-2xl overflow-hidden group shadow-md curor-pointer">
              <img
                src={bikeType2}
                alt=""
                className="w-full h-72 object-cover z-[5]"
              />
              <h3 className="absolute top-4 left-4 text-white text-2xl font-semibold rop-shadow-md x-[5]">
                TVS Riader
              </h3>
              <div className="absolute z-[5]">
                <div className="curv">
                  <div className="section-item-curv bike-type-curv ">
                    <i>
                      <BsArrowUpRight className="text-white text-xl" />
                    </i>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bike-type relative rounded-2xl overflow-hidden group shadow-md curor-pointer">
              <img
                src={bikeType3}
                alt=""
                className="w-full h-72 object-cover z-[5]"
              />
              <h3 className="absolute top-4 left-4 text-white text-2xl font-semibold rop-shadow-md x-[5]">
                Yamaha R15 V4
              </h3>
              <div className="absolute z-[5]">
                <div className="curv">
                  <div className="section-item-curv bike-type-curv">
                    <BsArrowUpRight className="text-white text-xl" />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bike-type relative rounded-2xl overflow-hidden group shadow-md cursor-pointer">
              <img
                src={bikeType4}
                alt=""
                className="w-full h-70 object-cover z-[5]"
              />
              <h3 className="absolute top-4 left-4 text-white text-2xl font-semibold rop-shadow-md x-[5]">
                Hero Splendor Plus
              </h3>
              <div className="absolute z-[5]">
                <div className="curv">
                  <div className="section-item-curv bike-type-curv">
                    <BsArrowUpRight className="text-white text-xl" />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bike-type relative rounded-2xl overflow-hidden group shadow-md curor-pointer">
              <img
                src={bikeType5}
                alt=""
                className="w-full h-72 object-cover z-[5]"
              />
              <h3 className="absolute top-4 left-4 text-white text-2xl font-semibold rop-shadow-md x-[5]">
                Honda Activa 6G
              </h3>
              <div className="absolute z-[5]">
                <div className="curv">
                  <div className="section-item-curv bike-type-curv">
                    <BsArrowUpRight className="text-white text-xl" />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bike-type relative rounded-2xl overflow-hidden group shadow-md curor-pointer">
              <img
                src={bikeType6}
                alt=""
                className="w-full h-72 object-cover z-[5]"
              />
              <h3 className="absolute top-4 left-4 text-white text-2xl font-semibold rop-shadow-md x-[5]">
                Royal Enfield Classic 350
              </h3>
              <div className="absolute z-[5]">
                <div className="curv">
                  <div className="section-item-curv bike-type-curv">
                    <BsArrowUpRight className="text-white text-xl" />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bike-type relative rounded-2xl overflow-hidden group shadow-md curor-pointer">
              <img
                src={bikeType7}
                alt=""
                className="w-full h-72 object-cover z-[5]"
              />
              <h3 className="absolute top-4 left-4 text-white text-2xl font-semibold rop-shadow-md x-[5]">
                TVS Apache RTR 160
              </h3>
              <div className="absolute z-[5]">
                <div className="curv">
                  <div className="section-item-curv bike-type-curv">
                    <BsArrowUpRight className="text-white text-xl" />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Service */}
      <div className="our-service lg:px-[12%] px-[8%] py-[150px] bg-[#1b1b1b] section-effect">
        <div className="our-service-content mb-20 text-center text-white">
          <p className="uppercase text-sm tracking-[5px] text-[#f5b754] mb-2">
            What We Do
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3 font-bricolage">
            Other Services
          </h2>
        </div>

        <div className="our-services-wrapper">
          <div className="grid w-full gap-12 grid-cols-1 lg:grid-cols-3 3xl:grid-cols-3">
            {/* Service 1 */}
            <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
              <h5 className="font-semibold text-3xl mb-3 font-bricolage">
                Daily Bike Rental
              </h5>
              <p className="text-white text-lg">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Libero, numquam saepe! Doloremque, qui! Officiis, possimus
                eveniet eum voluptas praesentium.
              </p>
              <div className="curv">
                <div className="service-item-curv section-item-curv">1.</div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
              <h5 className="font-semibold text-3xl mb-3 font-bricolage">
                Monthly Bike Rental
              </h5>
              <p className="text-white text-lg">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Libero, numquam saepe! Doloremque, qui! Officiis, possimus
                eveniet eum voluptas praesentium.
              </p>
              <div className="curv">
                <div className="service-item-curv section-item-curv">2.</div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
              <h5 className="font-semibold text-3xl mb-3 font-bricolage">
                Annual Bike Rental
              </h5>
              <p className="text-white text-lg">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Libero, numquam saepe! Doloremque, qui! Officiis, possimus
                eveniet eum voluptas praesentium.
              </p>
              <div className="curv">
                <div className="service-item-curv section-item-curv">3.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*  Testimonials */}
      <div className="Testimonials lg:px-[12%] px-[8%] py-[150px] bg-[#1b1b1b] section-effect">
        <div className="our-service-content mb-20 text-center text-white">
          <p className="uppercase text-sm tracking-[5px] text-[#f5b754] mb-2">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3 font-bricolage">
            What Client{" "}
            <span className="text-[#f5b754] font-bricolage">Say</span>
          </h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          pagination={{ clickable: true }}
          loop={true}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            0: { slidesPerView: 1 },
            1024: { slidesPerView: 2 },
            1400: { slidesPerView: 3 },
          }}
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="rounded-[30px] bg-[#222] text-left p-8 shadow-md h-full flex flex-col justify-between">
              <div className="flex justify-between items-center mb-6">
                <span className="text-7xl text-[#f4a950] mr-4">"</span>
                <div className="flex space-x-1">
                  {Array(5)
                    .fill()
                    .map((_, i) => (
                      <span key={i} className="text-[#f5b754]">
                        ★
                      </span>
                    ))}
                </div>
              </div>
              <div className="text-[#ccc] text-lg mb-6">
                Came in for walk-in inspection and oil change. Brown was a
                delight to deal with. He took my Bike right away.
              </div>
              <div className="flex items-center mt-6">
                <img
                  src={test1}
                  alt="user"
                  className="w-14 h-14 rounded-full mr-4"
                />
                <div>
                  <p className="font-semibold font-bricolage text-[#f5b754]">
                    Olivia Brown
                  </p>
                  <p className="text-[#999] text-sm">Customer</p>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="rounded-[30px] bg-[#222] text-left p-8 shadow-md h-full flex flex-col justify-between">
              <div className="flex justify-between items-center mb-6">
                <span className="text-7xl text-[#f4a950] mr-4">"</span>
                <div className="flex space-x-1">
                  {Array(5)
                    .fill()
                    .map((_, i) => (
                      <span key={i} className="text-[#f5b754]">
                        ★
                      </span>
                    ))}
                </div>
              </div>
              <div className="text-[#ccc] text-lg mb-6">
                Came in for walk-in inspection and oil change. Brown was a
                delight to deal with. He took my Bike right away.
              </div>
              <div className="flex items-center mt-6">
                <img
                  src={test2}
                  alt="user"
                  className="w-14 h-14 rounded-full mr-4"
                />
                <div>
                  <p className="font-semibold font-bricolage text-[#f5b754]">
                    Dan Martin
                  </p>
                  <p className="text-[#999] text-sm">Customer</p>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="rounded-[30px] bg-[#222] text-left p-8 shadow-md h-full flex flex-col justify-between">
              <div className="flex justify-between items-center mb-6">
                <span className="text-7xl text-[#f4a950] mr-4">"</span>
                <div className="flex space-x-1">
                  {Array(5)
                    .fill()
                    .map((_, i) => (
                      <span key={i} className="text-[#f5b754]">
                        ★
                      </span>
                    ))}
                </div>
              </div>
              <div className="text-[#ccc] text-lg mb-6">
                Came in for walk-in inspection and oil change. Brown was a
                delight to deal with. He took my Bike right away.
              </div>
              <div className="flex items-center mt-6">
                <img
                  src={test3}
                  alt="user"
                  className="w-14 h-14 rounded-full mr-4"
                />
                <div>
                  <p className="font-semibold font-bricolage text-[#f5b754]">
                    Emily Martin
                  </p>
                  <p className="text-[#999] text-sm">Customer</p>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 4 */}
          <SwiperSlide>
            <div className="rounded-[30px] bg-[#222] text-left p-8 shadow-md h-full flex flex-col justify-between">
              <div className="flex justify-between items-center mb-6">
                <span className="text-7xl text-[#f4a950] mr-4">"</span>
                <div className="flex space-x-1">
                  {Array(5)
                    .fill()
                    .map((_, i) => (
                      <span key={i} className="text-[#f5b754]">
                        ★
                      </span>
                    ))}
                </div>
              </div>
              <div className="text-[#ccc] text-lg mb-6">
                Came in for walk-in inspection and oil change. Brown was a
                delight to deal with. He took my Bike right away.
              </div>
              <div className="flex items-center mt-6">
                <img
                  src={test4}
                  alt="user"
                  className="w-14 h-14 rounded-full mr-4"
                />
                <div>
                  <p className="font-semibold font-bricolage text-[#f5b754]">
                    Olivia Brown
                  </p>
                  <p className="text-[#999] text-sm">Customer</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Blog */}
      <div className="blog lg:px-[12%] px-[8%] py-[150px] bg-[#1b1b1b] section-effect">
        <div className="blog-content mb-20 text-center text-white">
          <p className="uppercase text-sm tracking-[5px] text-[#f5b754] mb-2">
            Our Blog
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3 font-bricolage">
            Latest <span className="text-[#f5b754] font-bricolage">News</span>
          </h2>
        </div>

        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="ground rounded-2xl overflow-hidden bg-transparent transition-all duration-300 group">
              <img
                src={newsbike1}
                alt="blog-image"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="mt-8 px-5">
                <div className="relative bg-[#1d1d1d] text-white p-5 rounded-2xl shadow-md z-10 transition-all duration-500 group-hover:translate-y-3 group-hover:shadow-2xl flex flex-col justify-between">
                  <span className="absolute top-4 left-5 bg-[#f4a950] text-black text-xs font-semibold px-3 py-1 rounded-md shadow-md">
                    Sep 19, 2025
                  </span>

                  <div className="text-xs text-[#f4a950] mb-2 flex gap-4 items-center">
                    <span className="flex items-center gap-1">
                      <i className="ri-user-line text-sm"></i> Martin C
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="ri-folder-line text-sm"></i> Vehicle
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white leading-snug mb-3">
                    <a
                      href="#"
                      className="hover:text-[#f4a950] transition-colors duration-300"
                    >
                      Rental cost of Sports Bike
                    </a>
                  </h3>

                  <a
                    href="#"
                    className="w-10 h-10 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 rounded-full border border-[#f4a950] flex items-center justify-center transition-all duration-500 hover:bg-[#f4a950]"
                  >
                    <i className="ri-arrow-right-up-line text-[#f5b754] hover:text-[#f5b754] transition duration-300"></i>
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="ground rounded-2xl overflow-hidden bg-transparent transition-all duration-300 group">
              <img
                src={newsbike2}
                alt="blog-image"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="mt-8 px-5">
                <div className="relative bg-[#1d1d1d] text-white p-5 rounded-2xl shadow-md z-10 transition-all duration-500 group-hover:translate-y-3 group-hover:shadow-2xl flex flex-col justify-between">
                  <span className="absolute top-4 left-5 bg-[#f4a950] text-black text-xs font-semibold px-3 py-1 rounded-md shadow-md">
                    Sep 19, 2025
                  </span>

                  <div className="text-xs text-[#f4a950] mb-2 flex gap-4 items-center">
                    <span className="flex items-center gap-1">
                      <i className="ri-user-line text-sm"></i> Martin C
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="ri-folder-line text-sm"></i> Vehicle
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white leading-snug mb-3">
                    <a
                      href="#"
                      className="hover:text-[#f4a950] transition-colors duration-300"
                    >
                      Rental cost of Sports Bike
                    </a>
                  </h3>

                  <a
                    href="#"
                    className="w-10 h-10 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 rounded-full border border-[#f4a950] flex items-center justify-center transition-all duration-500 hover:bg-[#f4a950]"
                  >
                    <i className="ri-arrow-right-up-line text-[#f5b754] hover:text-[#f5b754] transition duration-300"></i>
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="ground rounded-2xl overflow-hidden bg-transparent transition-all duration-300 group">
              <img
                src={newsbike3}
                alt="blog-image"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="mt-8 px-5">
                <div className="relative bg-[#1d1d1d] text-white p-5 rounded-2xl shadow-md z-10 transition-all duration-500 group-hover:translate-y-3 group-hover:shadow-2xl flex flex-col justify-between">
                  <span className="absolute top-4 left-5 bg-[#f4a950] text-black text-xs font-semibold px-3 py-1 rounded-md shadow-md">
                    Sep 19, 2025
                  </span>

                  <div className="text-xs text-[#f4a950] mb-2 flex gap-4 items-center">
                    <span className="flex items-center gap-1">
                      <i className="ri-user-line text-sm"></i> Martin C
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="ri-folder-line text-sm"></i> Vehicle
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white leading-snug mb-3">
                    <a
                      href="#"
                      className="hover:text-[#f4a950] transition-colors duration-300"
                    >
                      Rental cost of Sports Bike
                    </a>
                  </h3>

                  <a
                    href="#"
                    className="w-10 h-10 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 rounded-full border border-[#f4a950] flex items-center justify-center transition-all duration-500 hover:bg-[#f4a950]"
                  >
                    <i className="ri-arrow-right-up-line text-[#f5b754] hover:text-[#f5b754] transition duration-300"></i>
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 4 */}
          <SwiperSlide>
            <div className="ground rounded-2xl overflow-hidden bg-transparent transition-all duration-300 group">
              <img
                src={newsbike4}
                alt="blog-image"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="mt-8 px-5">
                <div className="relative bg-[#1d1d1d] text-white p-5 rounded-2xl shadow-md z-10 transition-all duration-500 group-hover:translate-y-3 group-hover:shadow-2xl flex flex-col justify-between">
                  <span className="absolute top-4 left-5 bg-[#f4a950] text-black text-xs font-semibold px-3 py-1 rounded-md shadow-md">
                    Sep 19, 2025
                  </span>

                  <div className="text-xs text-[#f4a950] mb-2 flex gap-4 items-center">
                    <span className="flex items-center gap-1">
                      <i className="ri-user-line text-sm"></i> Martin C
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="ri-folder-line text-sm"></i> Vehicle
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white leading-snug mb-3">
                    <a
                      href="#"
                      className="hover:text-[#f4a950] transition-colors duration-300"
                    >
                      Rental cost of Sports Bike
                    </a>
                  </h3>

                  <a
                    href="#"
                    className="w-10 h-10 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 rounded-full border border-[#f4a950] flex items-center justify-center transition-all duration-500 hover:bg-[#f4a950]"
                  >
                    <i className="ri-arrow-right-up-line text-[#f5b754] hover:text-[#f5b754] transition duration-300"></i>
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
};

export default Index;
