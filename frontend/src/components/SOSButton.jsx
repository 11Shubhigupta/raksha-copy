import React, { useState } from "react";
import { AlertCircle } from "lucide-react";
import { sendSOS } from "../utils/sendSOS";
import "./SOSButton.css";

const SOSButton = ({ user }) => {
  const [isActive, setIsActive] = useState(false);
  const [countdown, setCountdown] = useState(5);

  const handleSOS = () => {
    if (!isActive) {
      setIsActive(true);
      let counter = 5;
      const countdownInterval = setInterval(() => {
        counter--;
        setCountdown(counter);
        if (counter === 0) {
          clearInterval(countdownInterval);
          sendSOS("manual");
          setIsActive(false);
          setCountdown(5);
        }
      }, 1000);
    } else {
      setIsActive(false);
      setCountdown(5);
    }
  };

  return (
    <div className="sos-button-container">
      <button
        className={`sos-button ${isActive ? "active" : ""}`}
        onClick={handleSOS}
        disabled={!user}
      >
        <AlertCircle size={24} />
        {isActive ? `CANCEL (${countdown})` : "SOS"}
      </button>
      {!user && (
        <p className="login-prompt">Please login to use SOS feature</p>
      )}
    </div>
  );
};

export default SOSButton;
