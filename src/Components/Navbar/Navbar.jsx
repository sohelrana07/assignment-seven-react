import React from "react";
import Container from "../Container/Container";

const Navbar = () => {
  return (
    <div className="w-full bg-white shadow-sm">
      <Container>
        <div className="navbar lg:px-0">
          <div className="navbar-start">
            <div className="dropdown text-black">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-white rounded-box z-1 mt-3 w-52 p-2 shadow font-medium"
              >
                <li>
                  <a href="#">Home</a>
                </li>
                <li>
                  <a href="#">FAQ</a>
                </li>
                <li>
                  <a href="#">Changelog</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Download</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
              </ul>
            </div>
            <a className="text-lg text-black lg:text-2xl font-bold">
              CS — Ticket System
            </a>
          </div>
          <div className="navbar-end ">
            <ul className="menu font-medium menu-horizontal px-1 text-black hidden lg:flex">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Changelog</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Download</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
            <button className="ml-1.5 btn border-0 shadow-none bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white flex items-center">
              <span>+</span> <span>New Ticket</span>
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
