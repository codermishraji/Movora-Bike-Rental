import React from "react";
import newsbike2 from "../assets/bike2.jpg";

function Services() {
  return (
    <>
     <div className="h-[800px] w-full"
             style={{
              backgroundImage: `url(${newsbike2})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >

      {/* Page section */}
      <div className="banner-section about-banner-section flex justify-center items-center">
        <div className="banner-section-content text-center z-15">
          <h1 className="uppercase text-[#f5b754]">- What We Do</h1>
          <h1 className="text-5xl font-semibold font-bricolage text-[#f5b754]">
            <span className="text-white font-bricolage">Our </span>Services
          </h1>
        </div>
      </div>
      </div>

      {/* Single Service Example */}

      <div className="service-container lg:px-[8%] px-[6%] py-[120px] bg-[#1b1b1b]">
        <div className="grid w-full gap-8 grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3">
          <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
            <h5 className="font-semibold text-[#f5b754] text-3xl mb-3 font-bricolage">
              Doorstep Delivery & Pickup
            </h5>
            <p className="text-white text-lg">
           Enjoy hassle-free rentals with bikes delivered and picked up right 
           from your location — no need to visit our store.
            </p>
            <div className="curv">
              <div className="service-item-curv section-item-curv">1.</div>
            </div>
          </div>

          <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
            <h5 className="font-semibold text-[#f5b754] text-3xl mb-3 font-bricolage">
              Well-Maintained Bikes
            </h5>
            <p className="text-white text-lg">
             Ride without worries! Our bikes are cleaned, checked, and tuned before
              every trip for your comfort and safety.
            </p>
            <div className="curv">
              <div className="service-item-curv section-item-curv">2.</div>
            </div>
          </div>

          <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
            <h5 className="font-semibold text-[#f5b754] text-3xl mb-3 font-bricolage">
              Helmet & Safety Kit Included
            </h5>
            <p className="text-white text-lg">
              Your safety is our top priority. Every rental comes with a certified
              helmet and basic safety kit to ensure a secure and worry-free ride
            </p>
            <div className="curv">
              <div className="service-item-curv section-item-curv">3.</div>
            </div>
          </div>

          <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
            <h5 className="font-semibold text-[#f5b754] text-3xl mb-3 font-bricolage">
              Multiple Bike Options
            </h5>
            <p className="text-white text-lg">
              Choose from a wide range of scooters, commuters, sports, and cruiser
              bikes to match your riding style and purpose.
            </p>
            <div className="curv">
              <div className="service-item-curv section-item-curv">4.</div>
            </div>
          </div>

          <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
            <h5 className="font-semibold text-[#f5b754] text-3xl mb-3 font-bricolage">
              24/7 Customer Support
            </h5>
            <p className="text-white text-lg">
              Our support team is available around the clock to assist you with bookings,
              issues, or on-road help — anytime, anywhere.
            </p>
            <div className="curv">
              <div className="service-item-curv section-item-curv">5.</div>
            </div>
          </div>

          <div className="service-item relative text-white rounded-[30px] bg-[#222222] w-full p-6">
            <h5 className="font-semibold text-[#f5b754] text-3xl mb-3 font-bricolage">
              Unlimited Kilometers Options
            </h5>
            <p className="text-white text-lg">
              Ride as far as you want! Choose our unlimited kilometer plans and explore
              without worrying about distance limits.
            </p>
            <div className="curv">
              <div className="service-item-curv section-item-curv">6.</div>
            </div>
          </div>

        </div>
      </div>


      {/* Other Services Section */}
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


    </>
  );
}

export default Services;
