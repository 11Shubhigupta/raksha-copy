// src/components/IncidentReport.jsx
import React, { useState } from "react";
import "./IncidentReport.css";
import "./ManualTrigger.css";

const IncidentReport = () => {
  const [formData, setFormData] = useState({
    type: "harassment",
    description: "",
    anonymous: true,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Simulate backend request delay
      await new Promise((res) => setTimeout(res, 1000));

      // Simulated successful response (you can connect API here)
      setSubmitted(true);
      setLoading(false);
      setMessage("✅ Your report has been sent successfully!");
      setFormData({
        type: "harassment",
        description: "",
        anonymous: true,
      });
    } catch (error) {
      console.error("Error:", error);
      setMessage("❌ Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="incident-report">
      <h2>Report Safety Incident</h2>

      {/* ✅ Success or error message */}
      {message && <div className="report-message">{message}</div>}

      {submitted ? (
        <div className="success-message">
          <h3>Thank you for reporting!</h3>
          <p>Your report has been submitted anonymously and will help make your community safer.</p>
          <button
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="btn btn-primary"
          >
            Report Another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Incident Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="harassment">Harassment</option>
              <option value="theft">Theft</option>
              <option value="assault">Assault</option>
              <option value="accident">Accident</option>
              <option value="suspicious">Suspicious Activity</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Description (Optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              placeholder="Provide details about the incident..."
            />
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="anonymous"
                checked={formData.anonymous}
                onChange={handleChange}
              />
              Report Anonymously
            </label>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      )}
    </div>
  );
};

export default IncidentReport;
