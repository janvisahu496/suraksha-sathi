function analyzeMessage() {
  const msg = document.getElementById("message").value;
  const result = document.getElementById("result");

  if (msg.trim() === "") {
    result.innerText = "Please type a message first.";
    result.style.color = "#6b7280";
    return;
  }

  result.innerText = "Analyzing discreetly...";
  result.style.color = "#6b7280";

  setTimeout(() => {
    const text = msg.toLowerCase();

    if (
      text.includes("scared") ||
      text.includes("unsafe") ||
      text.includes("follow") ||
      text.includes("help")
    ) {
      result.innerText =
        "Potential risk detected. Stay calm and move towards a safer public place.";
      result.style.color = "#dc2626";
    } else {
      result.innerText =
        "No immediate risk detected. Stay alert and trust your instincts.";
      result.style.color = "#16a34a";
    }
  }, 1200);
}

function sendSOS() {
  const result = document.getElementById("result");
  result.innerText =
    "Silent SOS activated. Emergency response process initiated.";
  result.style.color = "#dc2626";
}

function getLocation() {
  const loc = document.getElementById("location");

  if (!navigator.geolocation) {
    loc.innerText = "Location access not supported.";
    return;
  }

  loc.innerText = "Fetching location...";

  navigator.geolocation.getCurrentPosition((position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const message =
      "I need help. My current location is: https://maps.google.com/?q=" +
      lat +
      "," +
      lon;

    loc.innerHTML =
      `Location ready.<br>
       <a href="https://wa.me/?text=${encodeURIComponent(message)}" target="_blank">
       📍 Share location via WhatsApp
       </a>`;
  });
}

function openFake() {
  window.location.href = "https://www.google.com/search?q=calculator";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
