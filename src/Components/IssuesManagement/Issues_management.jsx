import React, { use } from "react";
import Card_Information from "../Card_Information/Card_Information";
import Container from "../Container/Container";

const Issues_management = ({ ticketPromise }) => {
  const initialData = use(ticketPromise);

  return (
    <Container>
      <div className="flex flex-col lg:flex-row justify-between gap-4 px-3 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full lg:max-w-[75%]">
          <h1 className="text-xl font-semibold col-span-full">
            Customer Tickets
          </h1>
          {initialData.map((data) => (
            <Card_Information key={data.id} data={data}></Card_Information>
          ))}
        </div>

        <div className="w-full lg:w-[27%]">
          <div className="bg-white p-4 shadow-md rounded-sm">
            <h1 className="text-xl font-semibold">Task Status</h1>
            <div className="py-10 text-center">
              <h3>No task in progress</h3>
              <p className="text-[#627382] text-sm">
                Click on a ticket to working
              </p>
            </div>
          </div>

          {/* <div className="bg-white p-4 shadow-md rounded-sm mt-10">
            <h1 className="text-xl font-semibold">Resolved Task</h1>
            <div className="py-4">
              <p className="text-[#627382] text-sm">No resolved tasks yet.</p>
            </div>
          </div> */}
        </div>
      </div>
    </Container>
  );
};

export default Issues_management;
