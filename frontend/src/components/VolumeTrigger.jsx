import React, { useEffect, useState, useRef } from "react";
import { sendSOS } from "../utils/sendSOS";

const VolumeTrigger = () => {
  const [count, setCount] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (e.code === "VolumeDown" || e.code === "AudioVolumeDown") {
        setCount((prev) => prev + 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (count === 0) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCount(0), 1500);
    if (count >= 3) {
      sendSOS("volume");
      setCount(0);
    }
  }, [count]);

  return (
    <p style={{ textAlign: "center", marginTop: "10px" }}>
      Press <b>Volume Down</b> 3 times quickly to send SOS.
    </p>
  );
};

export default VolumeTrigger;
