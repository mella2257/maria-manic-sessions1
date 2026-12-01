const BOOKING_EMAIL = "mariamanicwrestlings@gmail.com";
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("request").addEventListener("submit", function (event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const selectedSessions = data.getAll("session");
  if (!selectedSessions.length) {
    document.getElementById("form-message").textContent = "Please select at least one type of inquiry.";
    return;
  }
  const lines = [
    "MARIA MANIC — PRIVATE SESSION REQUEST",
    "",
    "ABOUT THE REQUESTER",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Phone / WhatsApp: ${data.get("phone") || "Not provided"}`,
    `Age 18+: ${data.get("age") ? "Confirmed" : "Not confirmed"}`,
    "",
    "DATE & LOCATION",
    `Preferred date: ${data.get("date")}`,
    `Preferred time: ${data.get("time")}`,
    `City: ${data.get("city")}`,
    `State / region: ${data.get("region") || "Not provided"}`,
    `Country: ${data.get("country")}`,
    `Venue preference: ${data.get("venue") || "Not specified"}`,
    "",
    "SESSION DETAILS",
    `Duration: ${data.get("duration")}`,
    `Inquiry type(s): ${selectedSessions.join(", ")}`,
    `Preferred session details: ${data.get("details") || "Not provided"}`,
    "",
    "SCREENING & SAFETY",
    `Previous experience: ${data.get("experience") || "Not specified"}`,
    `Experience / references: ${data.get("references") || "Not provided"}`,
    `Safety acknowledgement: ${data.get("safety") ? "Confirmed" : "Not confirmed"}`,
    "",
    "ADDITIONAL NOTES",
    data.get("notes") || "None",
    "",
    `Request terms acknowledged: ${data.get("terms") ? "Yes" : "No"}`,
    "",
    "This is a booking inquiry only and is not a confirmed appointment."
  ];
  const subject = encodeURIComponent("Private Session Request — " + data.get("name"));
  const body = encodeURIComponent(lines.join("\n"));
  document.getElementById("form-message").textContent = "Your email app should open with the request details. Review the message and press Send.";
  window.location.href = `mailto:${BOOKING_EMAIL}?subject=${subject}&body=${body}`;
});
