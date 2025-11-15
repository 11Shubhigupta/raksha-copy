import React from "react";
import { Link } from "react-router-dom";
import SOSButton from "../components/SOSButton";
import IncidentReport from "../components/IncidentReport";
import {
  Shield,
  MapPin,
  Users,
  AlertTriangle,
  Cpu,
} from "lucide-react";
import GestureRecognition from "../components/GestureRecognition";
import VoiceCommand from "../components/VoiceCommand";
import ManualTrigger from "../components/ManualTrigger";
import VolumeTrigger from "../components/VolumeTrigger";
import "./Home.css";

const Home = ({ user }) => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              {user ? (
                <>
                  <h1>Welcome, {user.name} 👋</h1>
                  <p>Your safety is our priority. Stay protected with Raksha.</p>
                </>
              ) : (
                <>
                  <h1>Your Safety is Our Priority</h1>
                  <p>
                    Raksha helps you stay safe with instant SOS alerts and
                    neighborhood incident reporting.
                  </p>
                </>
              )}

              <div className="hero-buttons">
                {!user ? (
                  <>
                    <Link to="/register" className="btn btn-primary">
                      Get Started
                    </Link>
                    <Link to="/login" className="btn btn-secondary">
                      Login
                    </Link>
                  </>
                ) : (
                  <SOSButton user={user} />
                )}
              </div>
            </div>
            <div className="hero-image">
              <Shield size={120} color="#4361ee" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>How Raksha Works</h2>
          <div className="feature-cards">
            <div className="feature-card">
              <AlertTriangle size={48} color="#4361ee" />
              <h3>Silent SOS</h3>
              <p>Trigger an emergency alert with a simple gesture or button.</p>
            </div>
            <div className="feature-card">
              <MapPin size={48} color="#4361ee" />
              <h3>Location Sharing</h3>
              <p>Your trusted contacts receive your live location instantly.</p>
            </div>
            <div className="feature-card">
              <Cpu size={48} color="#4361ee" />
              <h3>Smart Triggers</h3>
              <p>Trigger SOS using gestures, voice, or hardware buttons.</p>
            </div>
            <div className="feature-card">
              <Users size={48} color="#4361ee" />
              <h3>Community Alerts</h3>
              <p>Report safety incidents in your neighborhood.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Trigger Section */}
      <section className="trigger-section">
        <div className="container">
          <h2>Try Smart SOS Triggers</h2>
          <div className="triggers-grid">
            <div className="trigger-item">
              <ManualTrigger />
            </div>
            <div className="trigger-item">
              <VolumeTrigger />
            </div>
            <div className="trigger-item">
              <VoiceCommand />
            </div>
            <div className="trigger-item camera-section">
              <GestureRecognition />
            </div>
            {/* Facial Expression SOS removed completely */}
          </div>
        </div>
      </section>

      {/* Report Section */}
      <section className="report-section">
        <div className="container">
          <h2>Report an Incident</h2>
          <IncidentReport />
        </div>
      </section>
    </div>
  );
};

export default Home;
