import React from "react";
import Container from "../Container/Container";

const Card_Information = ({ data }) => {
  console.log(data);

  const { createdAt, customer, description, id, priority, status, title } =
    data;

  return (
    <div className="bg-white p-4 shadow-md rounded-sm">
      <div className="flex justify-between items-center">
        <h1 className="font-medium">{title}</h1>
        <h2 className="py-1 px-3 bg-[#B9F8CF] rounded-2xl text-[#0B5E06]">
          🟢 {status}
        </h2>
      </div>
      <p className="text-[#627382] text-sm mt-2">{description}</p>
      <div className="flex justify-between mt-4">
        <div className="flex gap-2.5">
          <p className="text-[#627382] text-sm">{id}</p>
          <p className="text-red-500 text-sm">{priority}</p>
        </div>
        <div className="flex gap-2.5">
          <p className="text-[#627382] text-sm">{customer}</p>
          <p className="text-[#627382] text-sm">
            <span>
              <i className="fa-regular fa-calendar"></i>
            </span>
            {createdAt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card_Information;
