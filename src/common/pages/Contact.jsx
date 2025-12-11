import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
          <Header/>

    <div className="bg-white text-gray-900 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">Contacts</h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio
          inventore placeat nemo voluptatem iure, iste asperiores quia amet
          sint. Soluta, doloremque ullam itaque atque totam quasi molestias
          cumque ducimus fuga voluptate suscipit.
        </p>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="flex flex-col items-center space-y-2">
            <FaMapMarkerAlt className="text-2xl text-gray-700" />
            <p>123 Main Street, Apt 4B,<br />Anytown, CA 91234</p>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <FaPhoneAlt className="text-2xl text-gray-700" />
            <p>+91 9874561230</p>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <FaEnvelope className="text-2xl text-gray-700" />
            <p>Bookstore@gmail.com</p>
          </div>
        </div>

        {/* Form and Map Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Contact Form */}
          <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Send me Message
            </h3>
            <form className="space-y-4">
              <input type="text" placeholder="Name" className="w-full border border-gray-300 rounded px-3 py-2 " />
              <input type="email" placeholder="Email Id" className="w-full border border-gray-300 rounded px-3 py-2 " />
              <textarea placeholder="Message" className="w-full border border-gray-300 rounded px-3 py-2 "></textarea>
              <button type="submit" className="w-full bg-gray-900 text-white py-2 rounded ">Send </button>
            </form>
          </div>

          {/* Google Map */}
          <div className="w-full h-80 rounded-lg overflow-hidden shadow-md">
            <iframe title="map" src="https://www.google.com/maps?q=Kakkanad,Kerala&output=embed" width="100%" height="100%" style={{ border: 0 }}></iframe>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default Contact;
