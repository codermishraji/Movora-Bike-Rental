import React, { useState } from "react";
import { Link } from "react-router-dom";
import bikeData from "../json/Bike.json";
import newsbike2 from "../assets/bike2.jpg";

const Bikes = () => {
  const [visible, setVisible] = useState(4);

  const handleLoadMore = () => {
    setVisible((prev) => prev + 2);
  };

  return (
    <>
      <div className="font-sans bg-[#121212] text-white">
        <div
          className="h-[800px] w-full"
          style={{
            backgroundImage: `url(${newsbike2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="banner-section about-banner-section flex justify-center items-center py-[370px]">
            <div className="banner-section-content text-center z-10">
              <h1 className="text-[#f5b754]">- RENT NOW</h1>
              <h1 className="text-5xl font-semibold font-bricolage text-[#f5b754]">
                <span className="text-white font-bricolage">
                  Select Sports Bike
                </span>{" "}
                With Us
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row  bg-[#121212] gap-8 px-4 sm:px-6 md:px-8 lg:px-[12%] py-12">
        {/* sidebar */}
        <div className="w-full md:w-[300px] bg-[#1a1a1a] rounded-2xl p-6 shadow-lg h-fit sticky top-0">
          <div className="bg-[#f5b754] rounded-xl p-1 mb-6 flex items-center">
            <input
              type="text"
              placeholder="Type Here...."
              className="bg-gray-900 text-white w-full px-3 py-2 rounded-xl focus:outline-none"
            />
            <span className="ml-2 text-black text-lg">
              <i className="ri-search-line"></i>
            </span>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <h4 className="font-semibold mb-2">Categories</h4>
            <ul className="text-sm space-y-1 text-gray-400">
              <li>Sports Bike</li>
              <li>TVS Raider</li>
              <li>Yamaha R15</li>
              <li>Hero Splendor Plus</li>
              <li>Honda Activa 6G</li>
              <li>Royal Enfield Classic 350</li>
            </ul>
          </div>

          {/* Pickup */}
          <div className="mb-6">
            <h4 className="font-semibold mb-2">Pickup Location</h4>
            <ul className="text-sm space-y-1 text-gray-400">
              <li>Indore</li>
              <li>Ujjain</li>
              <li>Dewas</li>
              <li>Omkareshwar</li>
              <li>Mhow</li>
              <li>Pithampur</li>
            </ul>
          </div>

          {/* Dropoff */}
          <div className="mb-6">
            <h4 className="font-semibold mb-2">Dropoff Location</h4>
            <ul className="text-sm space-y-1 text-gray-400">
              <li>Indore</li>
              <li>Ujjain</li>
              <li>Dewas</li>
              <li>Omkareshwar</li>
              <li>Mhow</li>
              <li>Pithampur</li>
            </ul>
          </div>
        </div>

        {/* Bike Cards */}
        <div className="flex-1 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bikeData.slice(0, visible).map((bike) => (
              <div
                key={bike.id}
                className="bg-[#1a1a1a] rounded-2xl overflow-hidden shadow-md hover:shadow-[#f5b754]/30 transition-shadow duration-300"
              >
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-300"
                />

                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-1">{bike.name}</h3>
                  <ul className="text-sm text-gray-400 space-y-1 mb-4">
                    <li><i className="ri-user-line mr-2 text-[#f5b754]"></i>Passengers:{bike.passengers} </li>
                    <li><i className="ri-settings-line mr-2 text-[#f5b754]"></i>Transmission:{bike.passengers} </li>
                    <li><i className="ri-suitcase-line mr-2 text-[#f5b754]"></i>Bags:{bike.passengers} </li>
                    </ul>
                    <div className="flex justify-between items-center">
                      <span className="text-[#f5b754] font-semibold text-lg">
                        ${bike.price}/day
                        </span>
                        <Link to={`/bike/${bike.id}`}>
                      <button className="bg-[#f5b754] text-black px-4 py-1 rounded-full text-sm hover:bg-[#f5b754]/90 transition">
                        Details
                      </button>
                    </Link>
                        </div>
                </div>
              </div>
            ))};
          </div>

          {/* Load More Button */}
          {visible < bikeData.length && (
            <div className="flex justify-center mt-8">
              <button
                onClick={handleLoadMore}
                className="bg-[#f5b754] text-black px-6 py-2 rounded-xl hover:bg-[#d4a43a] transition-colors"
              >
                Load More
              </button>
            </div>
          )};
        </div>
      </div>
    </>
  );
};

export default Bikes;