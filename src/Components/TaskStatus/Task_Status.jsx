import Status_Card from "../StatusCard/Status_Card";

const Task_Status = ({ inProgress, handleRemoveStatus }) => {
  return (
    <div>
      <h1 className="text-xl text-black font-semibold">Task Status</h1>
      {inProgress.length === 0 ? (
        <div className="py-7 px-4 mt-4 text-center bg-white shadow-md rounded-sm">
          <h3 className="text-black">No task in progress</h3>
          <p className="text-[#627382] text-sm mt-1">
            Click on a ticket to working
          </p>
        </div>
      ) : (
        inProgress.map((statusData) => (
          <Status_Card
            key={statusData.id}
            statusData={statusData}
            handleRemoveStatus={handleRemoveStatus}
          ></Status_Card>
        ))
      )}
    </div>
  );
};

export default Task_Status;
