import React from "react";
import newsbike1 from "../assets/bike1.jpg";

function Contact() {
  return (
    <>
      <div
        className="h-full w-full"
        style={{
          backgroundImage: `url(${newsbike1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="flex justify-center items-center py-[325px] bg-black/50">
          <div className="text-center text-white z-10">
            <h6 className="uppercase tracking-[4px] text-gray-300 mb-2">
              Get In Touch
            </h6>
            <h1 className="text-5xl font-semibold font-bricolage text-[#f5b754]">
              Contact Us
            </h1>
          </div>
        </div>
      </div>

      <div className="contact-wrapper lg:px-[8%] py-[10%] bg-[#1b1b1b] pb-[10px]">
        <div className="grid grid-cols-1 md:grid-cols-4 2xl:grid-cols-4 w-full gap-12">
          <div className="contact-item w-full group overflow-hidden relative bg-[#222] cursor-pointer p-12 text-white rounded-xl">
            <i className="fa-solid fa-envelope text-[#f5b754] text-5xl group-hover:text-black transition-colors duration-300"></i>
            <h4 className="font-bricolage text-2xl xl:4xl font-semibold mt-8 mb-2">
              Email us
            </h4>
            <p className="text-[#999] text-base xl:text-xl group-hover:text-black">
              Info@movora.com
            </p>
          </div>

          <div className="contact-item w-full group overflow-hidden relative bg-[#222] cursor-pointer p-12 text-white rounded-xl">
            <i className="fa-solid fa-location-dot text-[#f5b754] text-5xl group-hover:text-black transition-colors duration-300"></i>
            <h4 className="font-bricolage text-2xl xl:4xl font-semibold mt-8 mb-2">
              Address
            </h4>
            <p className="text-[#999] text-base xl:text-xl group-hover:text-black">
              Bharahut Nagar Satna (M.P.)
            </p>
          </div>

          <div className="contact-item w-full group overflow-hidden relative bg-[#222] cursor-pointer p-12 text-white rounded-xl">
            <i className="fa-solid fa-clock text-[#f5b754] text-5xl group-hover:text-black transition-colors duration-300"></i>
            <h4 className="font-bricolage text-2xl xl:4xl font-semibold mt-8 mb-2">
              Opening Hours
            </h4>
            <p className="text-[#999] text-base xl:text-xl group-hover:text-black">
              Mon-Sun: 8AM - 7PM
            </p>
          </div>

          <div className="contact-item w-full group overflow-hidden relative bg-[#222] cursor-pointer p-12 text-white rounded-xl">
            <i className="fa-solid fa-phone text-[#f5b754] text-5xl group-hover:text-black transition-colors duration-300"></i>
            <h4 className="font-bricolage text-2xl xl:4xl font-semibold mt-8 mb-2">
              Call us
            </h4>
            <p className="text-[#999] text-base xl:text-xl group-hover:text-black">
              +91 7723568945
            </p>
          </div>
        </div>
      </div>

      <div className="lg:px-[12%] px-[8%] bg-[#1b1b1b] pb-[120px]">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-15 items-center">
          <div>
            <h2 className="text-white text-3xl font-semibold mb-8 text-center">Get In Touch</h2>
            <form className="space-y-5 contact-inputs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none" />
                <input type="text" placeholder="Your Email" className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Your Number" className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none" />
                <input type="text" placeholder="Subject*" className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none" />
              </div>

              <textarea placeholder="Message" className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none"></textarea>
              <button type="button" className="bg-[#f5b754] hover:bg-[#e2a944] text-black px-14 py-4 text-xl rounded-full font-normal transition duration-300">
                Submit
              </button>
            </form>
          </div>

          <div className="w-full h-[400px] rounded-2xl overflow-hidden">
            <iframe
              className="w-full h-full"
              title="Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3632.5282277409535!2d80.8366572!3d24.5764506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39847fa79a75f53b%3A0x2a5e40d591f1e1a9!2sBharhut%20Nagar%2C%20Satna%2C%20Madhya%20Pradesh%20485001!5e0!3m2!1sen!2sin!4v1729254125253!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
