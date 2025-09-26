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
            <h3 className="text-gray-400">About Us</h3>
            <h3 className="text-gray-400">Our Mission</h3>
            <h3 className="text-gray-400">Contact Saled</h3>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Services</h3>
            <h3 className="text-gray-400">Products & Services</h3>
            <h3 className="text-gray-400">Customer Stories</h3>
            <h3 className="text-gray-400">Download Apps</h3>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Information</h3>
            <h3 className="text-gray-400">Privacy Policy</h3>
            <h3 className="text-gray-400">Terms & Conditions</h3>
            <h3 className="text-gray-400">Join Us</h3>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Social Links</h3>
            <h3 className="text-gray-400">
              <span className="bg-white p-1 rounded-full mr-1.5 text-black">
                <i className="fa-brands fa-x-twitter"></i>
              </span>
              @CS — Ticket System
            </h3>
            <h3 className="text-gray-400">
              <span className="bg-white p-1 rounded-full mr-1.5 text-black">
                <i className="fa-brands fa-linkedin-in"></i>
              </span>
              @CS — Ticket System
            </h3>
            <h3 className="text-gray-400">
              <span className="bg-white p-1 rounded-full mr-1.5 text-black">
                <i className="fa-brands fa-facebook-f"></i>
              </span>
              @CS — Ticket System
            </h3>
            <h3 className="text-gray-400">
              <span className="bg-white p-1 rounded-full mr-1.5 text-black">
                <i className="fa-solid fa-envelope"></i>
              </span>
              support@cst.com
            </h3>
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
