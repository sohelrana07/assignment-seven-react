import React from "react";

const Resolved_Status = ({ resolvedData }) => {
  const { title } = resolvedData;

  return (
    <div className="py-3.5 px-2 bg-green-50 rounded-lg mt-4 border border-gray-200 shadow-sm">
      <h3 title={title} className="text-sm text-black font-medium">
        {title}
      </h3>
      <h2 className="text-green-600 text-sm font-semibold mt-2">✔ Completed</h2>
    </div>
  );
};

export default Resolved_Status;
