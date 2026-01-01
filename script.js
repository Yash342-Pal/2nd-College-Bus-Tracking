// ================= NAVIGATION =================
function goDriver() {
  window.location.href = "driver.html";
}

function goStudent() {
  window.location.href = "student.html";
}

function startDriver() {
  window.location.href = "track.html";
}

function trackBus() {
  const bus = document.getElementById("bus").value;
  localStorage.setItem("selectedBus", bus);
  window.location.href = "track.html";
}

// ================= SETTINGS =================
function toggleSettings() {
  const panel = document.getElementById("settingsPanel");
  panel.style.display = panel.style.display === "block" ? "none" : "block";
}

// ================= MAP + TRACKING =================
if (document.getElementById("map")) {
  const selectedBus = localStorage.getItem("selectedBus") || "bus1";

  // Student fixed demo location
  const studentLocation = [22.7196, 75.8577];

  // Initial bus locations
  const buses = {
    bus1: { lat: 22.7155, lng: 75.8520 },
    bus2: { lat: 22.7100, lng: 75.8480 }
  };

  let busLat = buses[selectedBus].lat;
  let busLng = buses[selectedBus].lng;

  // Map init
  const map = L.map("map").setView(studentLocation, 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);

  // Icons
  const busIcon = L.icon({
    iconUrl: "https://img.icons8.com/color/48/bus.png",
    iconSize: [48, 48],
    iconAnchor: [24, 24]
  });

  const studentIcon = L.icon({
    iconUrl: "https://img.icons8.com/color/48/student-male.png",
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });


  // Markers
  const busMarker = L.marker([busLat, busLng], {
    icon: busIcon
  }).addTo(map).bindPopup("🚌 College Bus");

  const studentMarker = L.marker(studentLocation, {
    icon: studentIcon
  }).addTo(map).bindPopup("🎓 You are here").openPopup();

  // Distance calculation
  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  // ================= BUS MOVEMENT =================
  setInterval(() => {
    // 🔥 BUS ACTUALLY MOVES HERE
    busLat += 0.00025;
    busLng += 0.00015;

    busMarker.setLatLng([busLat, busLng]);

    const distance = getDistance(
      studentLocation[0],
      studentLocation[1],
      busLat,
      busLng
    );

    const eta = Math.max(1, Math.round((distance / 25) * 60));

    // Update info box
    document.getElementById("info").innerHTML = `
      🚌 Distance: ${distance.toFixed(2)} km <br>
      ⏱️ ETA: ${eta} min
    `;

    map.panTo([busLat, busLng], { animate: true });

  }, 2000);
}

// ================= SETTINGS HTML INJECT =================
const settingsBtn = document.getElementById("settingsBtn");
const settingsPanel = document.getElementById("settingsPanel");
const closeSettings = document.getElementById("closeSettings");

settingsBtn.onclick = () => {
  settingsPanel.style.display =
    settingsPanel.style.display === "block" ? "none" : "block";
};

closeSettings.onclick = () => {
  settingsPanel.style.display = "none";
};

// SETTINGS ACTIONS
document.getElementById("optLocation").onchange = (e) => {
  console.log("Location:", e.target.checked);
};

document.getElementById("optBus").onchange = (e) => {
  console.log("Bus:", e.target.checked);
};

document.getElementById("optETA").onchange = (e) => {
  console.log("ETA:", e.target.checked);
};
