import { toast } from "react-toastify";

const Status_Card = ({ statusData, handleRemoveStatus }) => {
  const handleStatus = () => {
    handleRemoveStatus(statusData.id);
    toast.success("Completed!");
  };

  return (
    <div className="p-4 mt-4 bg-white shadow-md rounded-sm">
      <h3 className="text-sm text-black font-semibold">{statusData.title}</h3>
      <button
        onClick={handleStatus}
        className="w-full mt-3 btn border-0 shadow-none bg-green-600 text-white font-semibold"
      >
        Complete
      </button>
    </div>
  );
};

export default Status_Card;
