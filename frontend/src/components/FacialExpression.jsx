// src/components/FacialExpression.jsx
import React, { useState, useEffect } from "react";
import "./FacialExpression.css"; 
const FacialExpression = () => {
  const [status, setStatus] = useState("Loading camera...");
  const [cameraActive, setCameraActive] = useState(false);

  useEffect(() => {
    const video = document.createElement("video");
    video.autoplay = true;
    video.width = 320;
    video.height = 240;

    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        video.srcObject = stream;
        setCameraActive(true);
        setStatus("✅ Camera active — detecting facial expression...");
      })
      .catch((err) => {
        console.error("Camera error:", err);
        setStatus("❌ Camera not accessible");
      });

    return () => {
      if (video.srcObject) {
        video.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="facial-box">
      <h3>😊 Facial Expression SOS</h3>
      <div className="camera-placeholder">
        {cameraActive ? (
          <p>Camera active (placeholder for face detection)</p>
        ) : (
          <p>{status}</p>
        )}
      </div>
      <p className="facial-status">{status}</p>
    </div>
  );
};

export default FacialExpression;
