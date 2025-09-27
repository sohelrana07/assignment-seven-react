import React, { use, useState } from "react";
import Card_Information from "../Card_Information/Card_Information";
import Container from "../Container/Container";
import Task_Status from "../TaskStatus/Task_Status";

const Issues_management = ({ ticketPromise, inProgress, setInProgress }) => {
  const initialData = use(ticketPromise);

  const [isStatus, setStatus] = useState(false);

  const handleStatus = () => {
    setStatus(true);
  };

  return (
    <Container>
      <div className="flex flex-col lg:flex-row items-start gap-4 px-3 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full lg:max-w-[75%]">
          <h1 className="text-xl font-semibold col-span-full">
            Customer Tickets
          </h1>
          {initialData.map((data) => (
            <Card_Information
              key={data.id}
              inProgress={inProgress}
              setInProgress={setInProgress}
              data={data}
            ></Card_Information>
          ))}
        </div>

        <div className="w-full lg:w-[27%]">
          <Task_Status
            inProgress={inProgress}
            isStatus={isStatus}
            handleStatus={handleStatus}
          ></Task_Status>

          <div className="bg-white p-4 shadow-md rounded-sm mt-10">
            <h1 className="text-xl font-semibold">Resolved Task</h1>
            <div className="py-4">
              <p className="text-[#627382] text-sm">No resolved tasks yet.</p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Issues_management;
