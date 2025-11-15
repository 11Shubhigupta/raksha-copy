// src/pages/Dashboard.jsx
import React, { useEffect, useState, useRef } from "react";
import "./Dashboard.css";
import { sendSOS } from "../utils/sendSOS";

const Dashboard = ({ user }) => {
  const [sosHistory, setSosHistory] = useState([]);
  const [spokenText, setSpokenText] = useState("");
  const [listening, setListening] = useState(false);
  const [sosTriggered, setSosTriggered] = useState(false);
  const recognitionRef = useRef(null);

  // ✅ Fetch SOS History
  const fetchSOSHistory = async () => {
    try {
      if (!user || !user._id) return;
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/sos/history/${user._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setSosHistory(data);
    } catch (error) {
      console.error("⚠️ Error fetching SOS history:", error);
    }
  };

  useEffect(() => {
    fetchSOSHistory();
  }, [user]);

  // ✅ Voice Recognition (linked to same SOS logic)
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("❌ Speech Recognition not supported. Use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript
        .trim()
        .toLowerCase();
      setSpokenText(transcript);

      if (
        transcript.includes("help") ||
        transcript.includes("held") ||
        transcript.includes("hell") ||
        transcript.includes("halp")
      ) {
        console.log("🚨 Voice Trigger Detected");
        triggerVoiceSOS();
      }
    };

    recognition.onend = () => {
      if (listening) recognition.start(); // auto-restart
    };

    recognition.start();
    setListening(true);
    console.log("🎤 Voice listening started...");
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setListening(false);
    console.log("🛑 Voice listening stopped.");
  };

  const triggerVoiceSOS = async () => {
    setSosTriggered(true);
    await sendSOS("voice");
    setTimeout(() => setSosTriggered(false), 5000);
    fetchSOSHistory();
  };

  if (!user) return <div className="dashboard-message">Loading user...</div>;

  return (
    <div className="dashboard-container">
      <h1>Welcome, {user.name}</h1>
      <p>Email: {user.email}</p>

      {/* 🚨 SOS Banner */}
      {sosTriggered && (
        <div className="sos-banner">🚨 SOS Triggered via Voice Command!</div>
      )}

      {/* 🎤 Voice Controls */}
      <div className="voice-controls">
        <p>🎤 Last heard: {spokenText || "Nothing yet..."}</p>
        {!listening ? (
          <button onClick={startListening} className="start-btn">
            ▶ Start Listening
          </button>
        ) : (
          <button onClick={stopListening} className="stop-btn">
            ⏹ Stop Listening
          </button>
        )}
      </div>

      {/* 📜 SOS History */}
      <div className="sos-history">
        <h2>Your SOS History</h2>
        {sosHistory.length === 0 ? (
          <p>No SOS requests found.</p>
        ) : (
          <ul>
            {sosHistory.map((sos, index) => (
              <li key={index}>
                📍 {sos.address || "Unknown location"} — ⏰{" "}
                {new Date(sos.timestamp).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
