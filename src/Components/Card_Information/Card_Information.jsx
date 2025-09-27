import React, { useState } from "react";
import Container from "../Container/Container";
import { toast } from "react-toastify";

const Card_Information = ({ data, inProgress, setInProgress }) => {
  const { createdAt, customer, description, id, priority, status, title } =
    data;

  const [disable, setDisable] = useState(false);

  const handleProgress = () => {
    if (disable) {
      toast.warning("Complaint is already in Progress!");
      return;
    }
    const newProgressData = [...inProgress, data];
    setInProgress(newProgressData);
    toast.success("In Progress!");
    setDisable(true);
  };

  return (
    <div onClick={handleProgress} className="bg-white p-4 shadow-md rounded-sm">
      <div className="flex justify-between items-center">
        <h1 className="text-black font-medium">{title}</h1>
        <h2
          className={`py-1 px-3 ${
            data.status === "In-Progress"
              ? "bg-[#F8F3B9] text-[#9C7700]"
              : "bg-[#B9F8CF]"
          } rounded-2xl text-[#0B5E06] text-sm`}
        >
          {data.status === "In-Progress" ? "🟡" : "🟢"} {status}
        </h2>
      </div>
      <p className="text-[#627382] text-sm mt-2">{description}</p>
      <div className="flex justify-between mt-4">
        <div className="flex gap-2.5">
          <p className="text-[#627382] text-sm">{id}</p>
          <p
            className={`${priority === "HIGH PRIORITY" && "text-red-500"} ${
              priority === "MEDIUM PRIORITY" && "text-[#FEBB0C]"
            } ${priority === "LOW PRIORITY" && "text-[#02A53B]"} text-sm`}
          >
            {priority}
          </p>
        </div>
        <div className="flex gap-2.5">
          <p className="text-[#627382] text-sm">{customer}</p>
          <p className="text-[#627382] text-sm">
            <span className="mr-1">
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
