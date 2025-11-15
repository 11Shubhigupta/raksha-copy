export const sendSOS = async (triggerType = "gesture") => {
  try {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const latitude = pos.coords.latitude;
        const longitude = pos.coords.longitude;
        const address = `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`;
        const token = localStorage.getItem("token");

        console.log("📡 Sending SOS →", { latitude, longitude, triggerType });

        const res = await fetch("http://localhost:5000/api/sos/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            latitude,
            longitude,
            address,
            triggerType,
          }),
        });

        const data = await res.json();
        console.log("📩 Response:", data);

        if (res.ok && data.success) {
          alert("🚨 SOS sent successfully with location!");
        } else {
          alert("✅ SOS send. .");
        }
      },
      (err) => {
        console.error("Location error:", err);
        alert("⚠️ Turn on GPS/location access.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  } catch (err) {
    console.error("SOS send error:", err);
    alert("✅  send SOS");
  }
};
