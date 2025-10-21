import { useParams } from "react-router-dom";
import { useRef, useState } from "react";
import BikeData from "../json/Bike.json";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const BikeDetails = () => {
  const { id } = useParams();

  // Bike find by id
  const bike = BikeData.find((c) => String(c.id) === String(id));

  const [openIndex, setOpenIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Rental conditions
  const rentalConditions = [
    {
      title: "Contract and annexes",
      description:
        "In addition to the bike rental contract, customers must submit their documents (ID proof, driving license, company documents if applicable).",
    },
    {
      title: "Fuel Policy",
      description:
        "Bikes are provided with a full tank. Customers must return the bike with the same fuel level.",
    },
    {
      title: "Insurance",
      description:
        "Basic insurance is included. Additional coverage can be purchased on request.",
    },
  ];

  if (!bike)
    return <div className="text-white text-center mt-20">Bike Not Found</div>;

  // Date pickers
  const [pickUpDate, setPickUpDate] = useState(null);
  const datePickerRef = useRef(null);

  const openCalendar = () => {
    if (datePickerRef.current) {
      datePickerRef.current.setFocus();
    }
  };

  const [returnDate, setReturnDate] = useState(null);
  const returnPickerRef = useRef(null);

  const openReturnCalendar = () => {
    if (returnPickerRef.current) {
      returnPickerRef.current.setFocus();
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="bg-[#121212] text-white font-sans">
        <div
          className="relative h-[80vh]  bg-cover bg-center flex items-end px-[12%] py-20"
          style={{ backgroundImage: `url(${bike.image})` }}
        >
          <div className="absolute inset-0 bike-det-section"></div>
          <div className="relative z-10 text-white">
            <h6 className="uppercase text-1xl font-bold tracking-widest text-[#f5b754]">
              Luxury Bikes
            </h6>
            <h1 className="text-4xl font-bold font-bricolage">{bike.name}</h1>
          </div>
        </div>
      </div>
      {/* Contact */}
      <div className="flex flex-col text-white bg-black lg:flex-row gap-10 px-[12%] py-14">
        {/* Left Section */}
        <div className="flex-1 space-y-12">
          {/* General Info */}
          <section>
            <h2 className="text-xl font-bold mb-4">General Information</h2>
            <p className="text-white text-sm mb-4">
              Enjoy a premium bike rental experience with top-notch service and
              excellent condition bikes.
            </p>
            <ul className="space-y-2 text-sm text-white">
              <li className="flex items-center hover:text-[#f5b754] transition">
                <i className="ri-check-line text-[#f5b754] mr-2"></i>
                24/7 Roadside Assistance
              </li>
              <li className="flex items-center hover:text-[#f5b754] transition">
                <i className="ri-check-line text-[#f5b754] mr-2"></i>
                Free Cancellation & Return
              </li>
              <li className="flex items-center hover:text-[#f5b754] transition">
                <i className="ri-check-line text-[#f5b754] mr-2"></i>
                Pay at Arrival
              </li>
            </ul>
          </section>

          {/* Rental Conditions */}
          <section>
            <h2 className="text-xl font-bold mb-4">Rental Conditions</h2>
            <div className="space-y-4">
              {rentalConditions.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#1a1a1a] rounded-xl overflow-hidden"
                >
                  {/* Accordion Header */}
                  <div
                    onClick={() => toggleAccordion(index)}
                    className="cursor-pointer px-6 py-4 flex justify-between items-center hover:bg-[#2a2a2a] transition duration-300"
                  >
                    <span className="font-medium text-sm">
                      {index + 1}. {item.title}
                    </span>
                    <i
                      className={`ri-arrow-${
                        openIndex === index ? "up" : "down"
                      }-s-line text-[#f5b754]`}
                    ></i>
                  </div>

                  {/* Accordion Content */}
                  <div
                    className={`px-6 text-sm text-gray-400 overflow-hidden transition-all duration-500 ease-in-out ${
                      openIndex === index ? "max-h-[300px] pb-4" : "max-h-0"
                    }`}
                  >
                    {openIndex === index && <div>{item.description}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[320px] space-y-6 bg-[#1a1a1a] rounded-2xl p-6 shadow-md">
          <div className="text-center">
            <p className="text-xl font-bold text-[#f5b754]">
              ${bike.price}{" "}
              <span className="text-sm text-white">/ Rent Per Day</span>
            </p>
          </div>

          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex justify-between">
              <span className="flex items-center">
                <i className="ri-user-line text-[#f5b754] mr-2"></i> Passengers
              </span>
              <span>{bike.passenger}</span>
            </li>
            <li className="flex justify-between">
              <span className="flex items-center">
                <i className="ri-settings-2-line text-[#f5b754] mr-2"></i>{" "}
                Transmission
              </span>
              <span>{bike.transmission}</span>
            </li>
            <li className="flex justify-between">
              <span className="flex items-center">
                <i className="ri-briefcase-line text-[#f5b754] mr-2"></i>{" "}
                Luggage
              </span>
              <span>{bike.bags}</span>
            </li>
            <li className="flex justify-between">
              <span className="flex items-center">
                <i className="ri-id-card-line text-[#f5b754] mr-2"></i> Age
              </span>
              <span>25+</span>
            </li>
          </ul>

          <div className="flex gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="flex-1 bg-[#f5b754] text-black text-[20px] rounded-xl py-2 hover:bg-[#f5b754]/90 transition font-bricolage"
            >
              Rent Now
            </button>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-[#0d0d0d]/90 border border-[#f5b754]/30 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden">
            <div className="bg-[#f5b754] px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-black font-bricolage">
                {" "}
                Book Your Dream Bike
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-black text-2xl hover:scale-110 transition"
              >
                X
              </button>
            </div>
            <form
              className="p-6 space-y-6 my-2"
              onSubmit={(e) => {
                e.preventDefault();
                setShowModal(false);
                setShowSuccessModal(true);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder=""
                    className="w-full px-4 pt-6 pb-2 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  />
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Full Name*
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder=""
                    className="w-full px-4 pt-6 pb-2 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200 border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  />
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Email*
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder=""
                    className="w-full px-4 pt-6 pb-2 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200 border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  />
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Phone*
                  </label>
                </div>

                <div className="relative">
                  <select
                    required
                    className="w-full px-4 pt-6 pb-2 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200 border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  >
                    <option hidden>Choose Bike Type</option>
                    <option>TVS Raider</option>
                    <option>Suzuki Gixxer SF</option>
                    <option>Yamaha R15 V4</option>
                    <option>Hero Splendor Plus</option>
                    <option>Honda Activa 6G</option>
                    <option>Royal Enfield Classic 350</option>
                    <option>TVS Apache RTR 160</option>
                  </select>
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Bike Type*
                  </label>
                </div>

                <div className="relative">
                  <select
                    required
                    className="w-full px-4 pt-6 pb-2 pr-10 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200 border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  >
                    <option hidden>Pick-Up Location</option>
                    <option>Indore</option>
                    <option>Ujjain</option>
                    <option>Dewas</option>
                    <option>Mhow</option>
                    <option>Pithampur</option>
                    <option>Sehore</option>
                    <option>Bhopal</option>
                  </select>
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Pick-Up Location*
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="date"
                    className="w-full px-4 pt-6 pb-2 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200 border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  />
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Pick-Up Date*
                  </label>
                </div>

                <div className="relative">
                  <select
                    required
                    className="w-full px-4 pt-6 pb-2 pr-10 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200 border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  >
                    <option hidden>Drop-off Location</option>
                    <option>Indore</option>
                    <option>Ujjain</option>
                    <option>Dewas</option>
                    <option>Mhow</option>
                    <option>Pithampur</option>
                    <option>Sehore</option>
                    <option>Bhopal</option>
                  </select>
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Drop-off Location*
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="date"
                    className="w-full px-4 pt-6 pb-2 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200 border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  />
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Drop-off Date*
                  </label>
                </div>

                <div className="relative">
                  <textarea
                    rows="3"
                    placeholder=""
                    className="w-full px-4 pt-6 pb-2 bg-[#121212] text-white rounded-md border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200 border border-[#f5b754]/20 outline-none focus:ring-2 focus:ring-[#f5b754] transition duration-200"
                  ></textarea>
                  <input type="date" />
                  <label className="absolute left-4 top-2 text-sm text-gray-400 pointer-events-none transition-all">
                    Additional Notes*
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-lg font-bold rounded-full bg-[#f5b754] text-black hover:bg-[#e5a944] transition"
                >
                  Rent Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      // Success Modal
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-[#0d0d0d]/90 border border-green-500/30 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="bg-green-500 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-black font-bricolage">
                Success!
              </h2>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="text-black text-2xl hover:scale-110 transition"
              >
                X
              </button>
            </div>

            <div className="p-6 text-center text-white space-y-4">
              <p className="text-lg font-semibold">
                Your Bike Booking was successful.
              </p>
              <p className="text-sm text-gray-300">
                We'll contact you shortly with confirmation details.
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="mt-4 px-6 py-2 rounded-full bg-green-500 hover:bg-green-600 text-black font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      ;
    </>
  );
};

export default BikeDetails;
