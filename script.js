/* ================= NAVIGATION ================= */

function goDriver() {
  location.href = "driver.html";
}

function goStudent() {
  location.href = "student.html";
}

function trackBus() {
  location.href = "track.html";
}

/* ================= DRIVER MODE (DEMO GPS) ================= */

let demoLat = 22.7185;
let demoLng = 75.8565;

function startDriver() {
  const status = document.getElementById("status");
  if (status) status.innerText = "GPS ON";

  setInterval(() => {
    demoLat += 0.0003;
    demoLng += 0.00025;

    localStorage.setItem(
      "busLocation",
      JSON.stringify({ lat: demoLat, lng: demoLng })
    );
  }, 2000);
}

/* ================= SETTINGS ================= */

function toggleSettings() {
  const panel = document.getElementById("settingsPanel");
  if (!panel) return;

  panel.style.display =
    panel.style.display === "block" ? "none" : "block";
}

function closeSettings() {
  const panel = document.getElementById("settingsPanel");
  if (panel) panel.style.display = "none";
}

/* ================= MAP + TRACKING ================= */

if (document.getElementById("map")) {

  // 🎓 Student fixed demo location
  const studentLocation = [22.7205, 75.8585];

  // 🗺️ Map init
  const map = L.map("map").setView(studentLocation, 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);

  // 🚌 Bus icon
  const busIcon = L.icon({
    iconUrl: "https://img.icons8.com/color/48/bus.png",
    iconSize: [48, 48],
    iconAnchor: [24, 24]
  });

  // 🎓 Student icon
  const studentIcon = L.icon({
    iconUrl: "https://img.icons8.com/color/48/student-male.png",
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });

  // initial bus location
  let busLat = demoLat;
  let busLng = demoLng;

  const busMarker = L.marker([busLat, busLng], { icon: busIcon })
    .addTo(map)
    .bindPopup("🚌 College Bus");

  const studentMarker = L.marker(studentLocation, { icon: studentIcon })
    .addTo(map)
    .bindPopup("🎓 You are here")
    .openPopup();

  // 📐 Distance (Haversine)
  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;

    return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2);
  }

  // 🔁 Update loop
  setInterval(() => {

    // get latest bus location
    const stored = localStorage.getItem("busLocation");
    if (stored) {
      const data = JSON.parse(stored);
      busLat = data.lat;
      busLng = data.lng;
    }

    // settings toggles
    const showBus =
      document.getElementById("toggleBus")?.checked ?? true;

    const showStudent =
      document.getElementById("toggleStudent")?.checked ?? true;

    const autoCenter =
      document.getElementById("toggleAutoCenter")?.checked ?? true;

    // bus visibility
    if (showBus) {
      if (!map.hasLayer(busMarker)) busMarker.addTo(map);
      busMarker.setLatLng([busLat, busLng]);
      if (autoCenter) map.panTo([busLat, busLng]);
    } else {
      if (map.hasLayer(busMarker)) map.removeLayer(busMarker);
    }

    // student visibility
    if (showStudent) {
      if (!map.hasLayer(studentMarker)) studentMarker.addTo(map);
    } else {
      if (map.hasLayer(studentMarker)) map.removeLayer(studentMarker);
    }

    // distance & ETA
    const distance = getDistance(
      studentLocation[0],
      studentLocation[1],
      busLat,
      busLng
    );

    const eta = Math.round((distance / 30) * 60); // 30 km/h avg

    const info = document.getElementById("info");
    if (info) {
      info.innerHTML =
        `🚌 Distance: <b>${distance} km</b><br>` +
        `⏱️ ETA: <b>${eta} min</b>`;
    }

  }, 2000);
}
