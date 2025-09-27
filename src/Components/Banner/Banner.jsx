import React from "react";
import bannerImg from "../../assets/vector1.png";
import Container from "../Container/Container";

const Banner = ({ inProgress, resolved }) => {
  return (
    <div>
      <Container>
        <div className="my-20 flex flex-col lg:flex-row justify-between items-center gap-6 px-3 lg:px-0">
          <div className="w-full lg:flex-1 relative bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-20 lg:px-40 lg:py-24 rounded-lg text-white text-center">
            <img
              src={bannerImg}
              alt="left banner image"
              className="absolute h-full object-cover top-0 left-0 opacity-50 lg:opacity-100"
            />
            <img
              src={bannerImg}
              alt="right banner image"
              className="absolute h-full object-cover top-0 right-0 scale-x-[-1] opacity-50 lg:opacity-100"
            />
            <div className="z-10">
              <h2 className="text-xl">In-Progress</h2>
              <h1 className="text-4xl font-semibold mt-3">
                {inProgress.length}
              </h1>
            </div>
          </div>

          <div className="w-full lg:flex-1 relative bg-gradient-to-r from-[#54CF68] to-[#00827A] p-20 lg:px-40 lg:py-24 rounded-lg text-white text-center">
            <img
              src={bannerImg}
              alt="left banner image"
              className="absolute h-full object-cover top-0 left-0 opacity-50 lg:opacity-100"
            />
            <img
              src={bannerImg}
              alt="right banner image"
              className="absolute h-full object-cover top-0 right-0 scale-x-[-1] opacity-50 lg:opacity-100"
            />
            <div className="z-10">
              <h2 className="text-xl">Resolved</h2>
              <h1 className="text-4xl font-semibold mt-3">{resolved.length}</h1>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Banner;
