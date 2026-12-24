const STORAGE_KEY = "civic-signal:prototype:v1";
const SESSION_KEY = "civic-signal:session:v1";

export const ISSUE_CATEGORIES = [
  "Pothole / Road Damage",
  "Garbage / Waste Overflow",
  "Waterlogging / Drainage",
  "Broken Streetlight",
  "Sewage / Open Drain",
  "Encroachment",
  "Other",
];

export const STATUSES = ["Pending", "In Progress", "Resolved", "Rejected"];
export const SEVERITIES = ["High", "Medium", "Low"];

function daysAgo(days, hours = 0) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(date.getHours() - hours);
  return date.toISOString();
}

function makeSampleReports() {
  return [
    {
      id: "CS-2026-0248", userEmail: "citizen@demo.local", citizenName: "Demo Citizen",
      category: "Broken Streetlight", severity: "High", location: "Dharampeth, near VNIT gate, Nagpur",
      description: "The streetlight near the main crossing has not been working for several nights. The road becomes difficult to navigate after sunset.",
      status: "In Progress", rejectionReason: "", imageData: "", createdAt: daysAgo(0, 4), updatedAt: daysAgo(0, 1),
      history: [
        { status: "Pending", note: "Report received and added to the civic queue.", at: daysAgo(0, 4) },
        { status: "In Progress", note: "A municipal team has been assigned to inspect the streetlight.", at: daysAgo(0, 1) },
      ],
    },
    {
      id: "CS-2026-0247", userEmail: "citizen@demo.local", citizenName: "Demo Citizen",
      category: "Garbage / Waste Overflow", severity: "Medium", location: "Laxmi Nagar, Ward 16, Nagpur",
      description: "A public waste bin is overflowing and waste has started spreading onto the footpath.",
      status: "Pending", rejectionReason: "", imageData: "", createdAt: daysAgo(0, 7), updatedAt: daysAgo(0, 7),
      history: [{ status: "Pending", note: "Report received and is awaiting municipal review.", at: daysAgo(0, 7) }],
    },
    {
      id: "CS-2026-0246", userEmail: "another.citizen@demo.local", citizenName: "Aarav Sharma",
      category: "Pothole / Road Damage", severity: "High", location: "Wardha Road, near Ajni Square, Nagpur",
      description: "A deep pothole is affecting the left lane and creating a hazard for two-wheelers.",
      status: "Resolved", rejectionReason: "", imageData: "", createdAt: daysAgo(3), updatedAt: daysAgo(1),
      history: [
        { status: "Pending", note: "Report received and added to the civic queue.", at: daysAgo(3) },
        { status: "In Progress", note: "Road maintenance team assigned.", at: daysAgo(2) },
        { status: "Resolved", note: "The reported pothole has been filled. Thank you for reporting it.", at: daysAgo(1) },
      ],
    },
    {
      id: "CS-2026-0245", userEmail: "another.citizen@demo.local", citizenName: "Meera Patil",
      category: "Waterlogging / Drainage", severity: "Medium", location: "Manish Nagar, Nagpur",
      description: "Water is accumulating along the roadside because the drain appears to be blocked.",
      status: "Rejected", rejectionReason: "The submitted location could not be identified. Please add a nearby landmark and resubmit.",
      imageData: "", createdAt: daysAgo(4), updatedAt: daysAgo(2),
      history: [
        { status: "Pending", note: "Report received and added to the civic queue.", at: daysAgo(4) },
        { status: "Rejected", note: "The submitted location could not be identified. Please add a nearby landmark and resubmit.", at: daysAgo(2) },
      ],
    },
    {
      id: "CS-2026-0244", userEmail: "another.citizen@demo.local", citizenName: "Kabir Deshmukh",
      category: "Sewage / Open Drain", severity: "High", location: "Sadar, Nagpur",
      description: "An open drain cover is damaged and sewage is spilling onto the roadside.",
      status: "In Progress", rejectionReason: "", imageData: "", createdAt: daysAgo(1), updatedAt: daysAgo(0, 5),
      history: [
        { status: "Pending", note: "Report received and added to the civic queue.", at: daysAgo(1) },
        { status: "In Progress", note: "The sanitation team has been assigned.", at: daysAgo(0, 5) },
      ],
    },
  ];
}

export function loadCivicData() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.complaints) && Array.isArray(parsed.notifications)) {
        return parsed;
      }
    }
  } catch {
    // Recover with a clean local demo store if browser storage is unavailable or corrupt.
  }
  const seeded = { users: [], complaints: makeSampleReports(), notifications: [] };
  saveCivicData(seeded);
  return seeded;
}

export function saveCivicData(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function readPortalSession() {
  try {
    const value = window.sessionStorage.getItem(SESSION_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function savePortalSession(session) {
  try {
    if (session) window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // The current in-memory session remains usable for this tab.
  }
}

export async function hashDemoPassword(password) {
  if (window.crypto?.subtle && window.TextEncoder) {
    const bytes = new TextEncoder().encode(password);
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  return "demo:" + btoa(unescape(encodeURIComponent(password)));
}

export function nextComplaintId(complaints) {
  const year = new Date().getFullYear();
  const maxSequence = complaints.reduce((max, complaint) => {
    const match = String(complaint.id).match(/-(\d+)$/);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  return "CS-" + year + "-" + String(maxSequence + 1).padStart(4, "0");
}

export function suggestComplaintDetails(description = "", location = "") {
  const value = (description + " " + location).toLowerCase();
  const rules = [
    { category: "Pothole / Road Damage", words: ["pothole", "road", "footpath", "pavement", "crack", "asphalt"] },
    { category: "Garbage / Waste Overflow", words: ["garbage", "waste", "rubbish", "trash", "bin", "litter"] },
    { category: "Waterlogging / Drainage", words: ["waterlog", "water logging", "flood", "drain", "water leakage", "water leak"] },
    { category: "Broken Streetlight", words: ["light", "streetlight", "street light", "lamp", "dark"] },
    { category: "Sewage / Open Drain", words: ["sewage", "sewer", "open drain", "manhole", "overflowing drain"] },
    { category: "Encroachment", words: ["encroach", "blocked footpath", "illegal parking", "obstruction"] },
  ];
  const match = rules.find((rule) => rule.words.some((word) => value.includes(word)));
  const severity = /(danger|accident|injury|open drain|sewage|deep pothole|electric|sparking|overflow)/.test(value)
    ? "High"
    : /(blocked|leak|waterlog|garbage|broken|damage)/.test(value)
      ? "Medium"
      : "Low";
  return { category: match?.category || "Other", severity };
}

export function makeStatusMessage(complaint, status, rejectionReason = "") {
  const greeting = complaint.citizenName ? complaint.citizenName + ", " : "";
  if (status === "In Progress") {
    return greeting + "your report " + complaint.id + " has been assigned to the municipal team. Work is now in progress. We’ll share another update when the team records its findings.";
  }
  if (status === "Resolved") {
    return greeting + "your report " + complaint.id + " has been marked resolved. Thank you for helping improve your neighbourhood.";
  }
  if (status === "Rejected") {
    return greeting + "your report " + complaint.id + " could not be accepted for action. Reason: " + rejectionReason;
  }
  return greeting + "your report " + complaint.id + " is back in the pending queue for review.";
}

export function unreadNotificationCount(data, email) {
  return data.notifications.filter((item) => item.userEmail === email && !item.read).length;
}
