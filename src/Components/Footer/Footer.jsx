import React from "react";
import Container from "../Container/Container";

const Footer = () => {
  return (
    <div className="w-full bg-black py-20 px-3 lg:px-0 mt-20">
      <Container>
        <div className="text-white grid lg:grid-cols-5 gap-10">
          <div className="space-y-4">
            <h1 className="text-xl font-bold">CS — Ticket System</h1>
            <p className="text-gray-400 text-justify -tracking-widest">
              It is a modern customer support platform designed to streamline
              ticket management and improve response efficiency. It provides
              real-time updates on in-progress and resolved tickets, prioritizes
              customer requests, and offers detailed insights for support teams.
              The system ensures a seamless experience for both agents and
              customers, enhancing overall service quality.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Company</h3>
            <h5 className="text-gray-400 hover:underline">About Us</h5>
            <h5 className="text-gray-400 hover:underline">Our Mission</h5>
            <h5 className="text-gray-400 hover:underline">Contact Saled</h5>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Services</h3>
            <h5 className="text-gray-400 hover:underline">Products & Services</h5>
            <h5 className="text-gray-400 hover:underline">Customer Stories</h5>
            <h5 className="text-gray-400 hover:underline">Download Apps</h5>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Information</h3>
            <h5 className="text-gray-400 hover:underline">Privacy Policy</h5>
            <h5 className="text-gray-400 hover:underline">Terms & Conditions</h5>
            <h5 className="text-gray-400 hover:underline">Join Us</h5>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Social Links</h3>
            <h5 className="text-gray-400 hover:underline">
              <span className="bg-white p-1 rounded-full mr-1.5 text-black">
                <i className="fa-brands fa-x-twitter"></i>
              </span>
              @CS — Ticket System
            </h5>
            <h5 className="text-gray-400 hover:underline">
              <span className="bg-white p-1 rounded-full mr-1.5 text-black">
                <i className="fa-brands fa-linkedin-in"></i>
              </span>
              @CS — Ticket System
            </h5>
            <h5 className="text-gray-400 hover:underline">
              <span className="bg-white p-1 rounded-full mr-1.5 text-black">
                <i className="fa-brands fa-facebook-f"></i>
              </span>
              @CS — Ticket System
            </h5>
            <h5 className="text-gray-400 hover:underline">
              <span className="bg-white p-1 rounded-full mr-1.5 text-black">
                <i className="fa-solid fa-envelope"></i>
              </span>
              support@cst.com
            </h5>
          </div>
          <p className="pt-20 text-center col-span-full">
            © 2025 CS — Ticket System. All rights reserved.
          </p>
        </div>
      </Container>
    </div>
  );
};

export default Footer;
