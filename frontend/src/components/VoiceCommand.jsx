import React, { useEffect, useState, useRef } from "react";
import { sendSOS } from "../utils/sendSOS";
import "./VoiceCommand.css";

const VoiceCommand = () => {
  const [spokenText, setSpokenText] = useState("");
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");

  const recognitionRef = useRef(null);
  const lastTriggerRef = useRef(0);
  const restartTimeout = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("❌ Speech Recognition not supported. Use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognitionRef.current = recognition;

    // When listening starts
    recognition.onstart = () => {
      setListening(true);
      if (restartTimeout.current) {
        clearTimeout(restartTimeout.current);
        restartTimeout.current = null;
      }
    };

    // Auto restart if it stops
    recognition.onend = () => {
      setListening(false);
      restartTimeout.current = setTimeout(() => {
        try {
          recognition.start();
        } catch {}
      }, 1000);
    };

    // When voice is detected
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join(" ")
        .trim()
        .toLowerCase();

      setSpokenText(transcript); // show exact spoken words

      // Detect HELP-like words
      if (
        transcript.includes("help") ||
        transcript.includes("held") ||
        transcript.includes("hell") ||
        transcript.includes("halp")
      ) {
        const now = Date.now();

        if (now - lastTriggerRef.current > 8000) {
          lastTriggerRef.current = now;

          // Send SOS
          sendSOS("voice");

          // Alert message on screen
          setMessage(
            "🚨 You said 'help' — SOS sent for your safety. Stay calm."
          );

          // Remove alert after 10 seconds
          setTimeout(() => setMessage(""), 10000);
        }
      }
    };

    recognition.start();

    return () => {
      recognition.stop();
    };
  }, []);

  return (
    <div className="voice-command">
      <h3>🎤 Voice Command SOS</h3>

      <p>Status: {listening ? "✅ Listening..." : "❌ Not Listening"}</p>

      <p>📝 Last heard: {spokenText || "..."}</p>

      {message && <div className="voice-alert">{message}</div>}
    </div>
  );
};

export default VoiceCommand;
