import React, { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import * as tf from "@tensorflow/tfjs";
import * as handpose from "@tensorflow-models/handpose";
import { sendSOS } from "../utils/sendSOS";
import "./GestureRecognition.css";

const GestureRecognition = () => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("Loading handpose model...");
  const [model, setModel] = useState(null);
  const [lastSOS, setLastSOS] = useState(0);

  // Load model once
  useEffect(() => {
    const loadModel = async () => {
      await tf.ready();
      const loaded = await handpose.load();
      console.log("✅ Handpose model loaded");
      setModel(loaded);
      setStatus("✅ Model loaded — show open palm to send SOS");
    };
    loadModel();
  }, []);

  // Detection loop
  useEffect(() => {
    if (!model) return;
    let animationFrame;

    const detectHands = async () => {
      if (
        webcamRef.current &&
        webcamRef.current.video.readyState === 4
      ) {
        const video = webcamRef.current.video;
        const predictions = await model.estimateHands(video);
        drawHands(predictions, video);

        if (predictions.length > 0) {
          const landmarks = predictions[0].landmarks;
          if (isPalmOpen(landmarks)) {
            const now = Date.now();
            if (now - lastSOS > 10000) {
              console.log("✋ Palm detected — sending SOS");
              setStatus("🚨 Palm detected — SOS sent");
              sendSOS("gesture");
              setLastSOS(now);
            }
          }
        }
      }
      animationFrame = requestAnimationFrame(detectHands);
    };

    detectHands();
    return () => cancelAnimationFrame(animationFrame);
  }, [model, lastSOS]);

  const isPalmOpen = (landmarks) => {
    const tips = [8, 12, 16, 20];
    return tips.every((tip) => landmarks[tip][1] < landmarks[tip - 2][1]);
  };

  const drawHands = (predictions, video) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    if (predictions.length > 0) {
      predictions.forEach((p) => {
        p.landmarks.forEach(([x, y]) => {
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, 2 * Math.PI);
          ctx.fillStyle = "red";
          ctx.fill();
        });
      });
    }
  };

  return (
    <div className="gesture-box">
      <h3>✋ Palm Gesture SOS</h3>
      <div className="camera-wrapper">
        <Webcam
          ref={webcamRef}
          mirrored
          audio={false}
          className="gesture-webcam"
          videoConstraints={{
            width: 640,
            height: 480,
            facingMode: "user",
          }}
        />
        <canvas
          ref={canvasRef}
          width={640}
          height={480}
          className="gesture-canvas"
        />
      </div>
      <p className="gesture-status">{status}</p>
    </div>
  );
};

export default GestureRecognition;
