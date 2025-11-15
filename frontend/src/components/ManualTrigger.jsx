import React from "react";

const ManualTrigger = () => {
  const handleClick = () => {
    alert("🚨 Emergency Trigger Activated!");
  };

  return (
    <div className="manual-trigger">
      <button 
        onClick={handleClick} 
        className="bg-red-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-red-700 transition"
      >
        Trigger Alert
      </button>
    </div>
  );
};

export default ManualTrigger;
