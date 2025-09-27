// import React, { use } from "react";
import Card_Information from "../Card_Information/Card_Information";
import Container from "../Container/Container";
import Task_Status from "../TaskStatus/Task_Status";
import Resolved_Status from "../ResolvedStatus/Resolved_Status";

const Issues_management = ({
  // ticketPromise,
  tickets,
  inProgress,
  setInProgress,
  handleRemoveStatus,
  resolved,
}) => {
  // const initialData = use(ticketPromise);

  return (
    <Container>
      <div className="flex flex-col lg:flex-row items-start gap-4 px-3 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full lg:max-w-[75%]">
          <h1 className="text-xl font-semibold col-span-full">
            Customer Tickets
          </h1>
          {tickets.map((data) => (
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
            handleRemoveStatus={handleRemoveStatus}
          ></Task_Status>

          <div className="bg-white py-4 px-4 shadow-md rounded-sm mt-10">
            <h1 className="text-xl font-semibold">Resolved Task</h1>
            {resolved.length === 0 ? (
              <div className="py-3">
                <p className="text-[#627382] text-sm">No resolved tasks yet.</p>
              </div>
            ) : (
              resolved.map((resolvedData) => (
                <Resolved_Status
                  key={resolvedData.id}
                  resolvedData={resolvedData}
                ></Resolved_Status>
              ))
            )}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Issues_management;
