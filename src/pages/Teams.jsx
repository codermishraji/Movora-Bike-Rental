import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Pagination, Autoplay } from "swiper/modules";

// ✅ Import team and background images
import newsbike1 from "../assets/bike2.jpg";
import sup1 from "../assets/sup1.jpg";
import sup2 from "../assets/sup2.jpg";
import sup3 from "../assets/sup3.jpg";
import sup4 from "../assets/sup4.jpg";
import sup5 from "../assets/sup5.jpg";
import sup6 from "../assets/sup6.jpg";

const Teams = () => {
  const [activeTab, setActiveTab] = useState("Biography");

  const tabs = ["Biography", "Education", "Awards"];

  const content = {
    Biography:
      "Biography utate ons amet ravida haretra nuam the duru miss uctus the drana accumsan justo aliquam sit amet auctor orci done vitae risus duis the nisan sapien.",
    Education:
      "Education utate ons amet ravida haretra nuam the duru miss uctus the drana accumsan justo aliquam sit amet auctor orci done vitae risus duis the nisan sapien.",
    Awards:
      "Awards utate ons amet ravida haretra nuam the duru miss uctus the drana accumsan justo aliquam sit amet auctor orci done vitae risus duis the nisan sapien.",
  };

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
      {/* ---------- Hero Section ---------- */}
      <div
        className="h-full w-full"
        style={{
          backgroundImage: `url(${newsbike1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="flex justify-center items-center py-[300px] bg-black/50">
          <div className="text-center text-white z-10">
            <h6 className="uppercase tracking-[4px] text-gray-300 mb-2">
              Sales Consultant
            </h6>
            <h1 className="text-5xl font-semibold font-bricolage text-[#f5b754]">
              Olivia Brown
            </h1>
          </div>
        </div>
      </div>

      {/* ---------- Biography Tabs Section ---------- */}
      <div className="teams-container px-[8%] 2xl:px-[18%] py-[80px] bg-[#121212] text-white">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="teams-image w-full lg:w-1/2">
            <img src={sup1} alt="team" className="rounded-1xl shadow-lg mb-10" />
            <div className="teams-icons flex gap-3">
              <i className="fa-brands fa-facebook-f border border-[#f5b754] hover:bg-[#f5b754] transition-colors h-10 w-10 text-xl flex justify-center items-center rounded-full cursor-pointer"></i>
              <i className="fa-brands fa-x-twitter border border-[#f5b754] hover:bg-[#f5b754] transition-colors h-10 w-10 text-xl flex justify-center items-center rounded-full cursor-pointer"></i>
              <i className="fa-brands fa-linkedin-in border border-[#f5b754] hover:bg-[#f5b754] transition-colors h-10 w-10 text-xl flex justify-center items-center rounded-full cursor-pointer"></i>
              <i className="fa-brands fa-instagram border border-[#f5b754] hover:bg-[#f5b754] transition-colors h-10 w-10 text-xl flex justify-center items-center rounded-full cursor-pointer"></i>
            </div>
            <p className="mt-4 text-[#999] text-lg">
              My E-mail Address: {""}
              <a href="#" className="text-white underline">Info@Example</a>
            </p>
          </div>

          {/* Text Content */}
          <div className="teams-content w-full lg:w-1/2">
          <h5 className="text-1xl md:text-2xl font-semibold mb-4 font-bricolage">
            Hello, I'm Abhilasha Mishra. I work as the Founder & CEO at Movora Sports Bike Rental.</h5>
          <p className="text-[#999] text-lg mb-8">
            Bike rental utate amet ravida haretra nuam the duru miss uctus the drana accumsan justo aliquam sit amet auctor vitaerisus duise the nisan sapien in the miss rana duru lorem ipsum silver sapien.
            </p>
            <ul className="mb-9 space-y-3">
              <li className="flex items-center gap-2 text-xl text-[#999]">
                <i className="fa-solid fa-check text-[#f5b754] bg-[#222] px-4 py-3 text-xl rounded-[50px]"></i>
                B Driver License
                </li>

                 <li className="flex items-center gap-2 text-xl text-[#999]">
                <i className="fa-solid fa-check text-[#f5b754] bg-[#222] px-4 py-3 text-xl rounded-[50px]"></i>
                   Bachelor's Degree
                </li>

                 <li className="flex items-center gap-2 text-xl text-[#999]">
                <i className="fa-solid fa-check text-[#f5b754] bg-[#222] px-4 py-3 text-xl rounded-[50px]"></i>
                  Good English
                </li>
              </ul>
          </div>

          {/* Tabs */}
          <div className="w-full lg:w-1/2">
            <div className="flex flex-wrap gap-3 mb-6">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full border ${
                    activeTab === tab
                      ? "bg-[#f5b754] text-black border-[#f5b754]"
                      : "border-gray-500 text-gray-300 hover:text-white hover:border-[#f5b754]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <p className="text-gray-300 leading-relaxed">{content[activeTab]}</p>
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

export default Teams;
