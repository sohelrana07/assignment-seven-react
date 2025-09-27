const Task_Status = ({ inProgress, isStatus, handleStatus }) => {
  return (
    <div>
      <h1 className="text-xl font-semibold">Task Status</h1>

      {inProgress.length === 0 ? (
        <div className="py-8 px-4 mt-4 text-center bg-white shadow-md rounded-sm">
          <h3>No task in progress</h3>
          <p className="text-[#627382] text-sm mt-1">
            Click on a ticket to working
          </p>
        </div>
      ) : (
        inProgress.map((status) => (
          <div
            key={status.id}
            className="p-4 mt-4 bg-white shadow-md rounded-sm"
          >
            <h3 className="text-sm font-semibold">{status.title}</h3>

            {isStatus ? (
              <h2 className="text-green-600 mt-4">✔ Completed</h2>
            ) : (
              <button
                onClick={handleStatus}
                className="w-full mt-4 btn bg-green-600 text-white font-semibold"
              >
                Complete
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Task_Status;
