/* Amalhood booking journey.
   Sample inventory only — no property here is a signed partner. Replace HOTELS with
   real data once agreements are in place. Selections persist in sessionStorage so a
   guest can move between pages without an account; the account system replaces this. */

const HOTELS = [
  {
    id: "mission-valley-suites",
    name: "Mission Valley Suites",
    market: "San Diego",
    neighborhood: "Mission Valley",
    image: "/images/living-suite.jpg",
    blurb: "Quiet garden-style suites a few minutes from Fashion Valley, the trolley line, and the 8.",
    availability: "Rooms opening from the 8th",
    amenities: ["Full kitchen", "Free parking", "On-site laundry", "Pool", "Pet-friendly", "Weekly housekeeping"],
    rooms: [
      { id: "studio", name: "Studio Suite", rate: 2850, sleeps: 2, desc: "Open plan with a queen bed, full kitchen, and a seating area by the window." },
      { id: "one-bed", name: "One-Bedroom Suite", rate: 3400, sleeps: 4, desc: "Separate bedroom with a door, sofa bed in the living room, and a full kitchen." }
    ]
  },
  {
    id: "harbor-point-residences",
    name: "Harbor Point Residences",
    market: "San Diego",
    neighborhood: "Point Loma",
    image: "/images/living-couch.jpg",
    blurb: "Bright corner suites near the harbor, built for stays measured in months rather than nights.",
    availability: "Good availability",
    amenities: ["Full kitchen", "Washer / dryer in unit", "Covered parking", "Fitness room", "Workspace", "Weekly housekeeping"],
    rooms: [
      { id: "studio", name: "Harbor Studio", rate: 2950, sleeps: 2, desc: "Queen bed, kitchenette, and a proper desk with harbour light all afternoon." },
      { id: "one-bed", name: "One-Bedroom Residence", rate: 3600, sleeps: 4, desc: "King bedroom, separate living room, in-unit washer and dryer." }
    ]
  },
  {
    id: "anaheim-garden-suites",
    name: "Anaheim Garden Suites",
    market: "Orange County",
    neighborhood: "Anaheim",
    image: "/images/living-match.jpg",
    blurb: "Family-sized suites off Harbor Boulevard, with the kind of monthly rate that makes a long stay work.",
    availability: "Limited — two suites left",
    amenities: ["Full kitchen", "Free parking", "Free breakfast", "Pool", "Laundry on site", "Pet-friendly"],
    rooms: [
      { id: "studio", name: "Garden Studio", rate: 2650, sleeps: 2, desc: "Queen bed, kitchenette, and a patio door onto the courtyard." },
      { id: "two-queen", name: "Two-Queen Suite", rate: 3150, sleeps: 4, desc: "Two queen beds, a sitting area, and a full kitchen — built for families." }
    ]
  },
  {
    id: "irvine-spectrum-stay",
    name: "Irvine Spectrum Stay",
    market: "Orange County",
    neighborhood: "Irvine",
    image: "/images/living-live.jpg",
    blurb: "Business-park calm near the Spectrum, popular with project teams and relocating families.",
    availability: "Good availability",
    amenities: ["Full kitchen", "Workspace", "Covered parking", "Fitness room", "Grocery delivery", "Weekly housekeeping"],
    rooms: [
      { id: "studio", name: "Spectrum Studio", rate: 3100, sleeps: 2, desc: "Queen bed, full kitchen, and a dedicated desk with fast Wi-Fi." },
      { id: "one-bed", name: "One-Bedroom Suite", rate: 3750, sleeps: 4, desc: "Separate bedroom, living room with a sofa bed, and a dining table that seats four." }
    ]
  },
  {
    id: "westside-court",
    name: "Westside Court",
    market: "Los Angeles",
    neighborhood: "Culver City",
    image: "/images/hero-suite.jpg",
    blurb: "Walkable Culver City address, a short hop to the studios and the Expo Line.",
    availability: "Rooms opening from the 15th",
    amenities: ["Full kitchen", "Washer / dryer in unit", "Parking", "Rooftop terrace", "Workspace", "Pet-friendly"],
    rooms: [
      { id: "studio", name: "Court Studio", rate: 3250, sleeps: 2, desc: "Queen bed, galley kitchen, and a living nook that actually fits a couch." },
      { id: "one-bed", name: "One-Bedroom Loft", rate: 3900, sleeps: 4, desc: "Upstairs bedroom, double-height living room, washer and dryer in the unit." }
    ]
  },
  {
    id: "bay-harbor-suites",
    name: "Bay Harbor Suites",
    market: "San Francisco",
    neighborhood: "SoMa",
    image: "/images/hero-live.jpg",
    blurb: "City-centre suites within walking distance of the Financial District and Caltrain.",
    availability: "Limited — one suite left",
    amenities: ["Kitchenette", "Laundry on site", "Fitness room", "Workspace", "Transit at the door", "Weekly housekeeping"],
    rooms: [
      { id: "studio", name: "City Studio", rate: 3600, sleeps: 2, desc: "Queen bed, kitchenette, and a corner window over the street." },
      { id: "one-bed", name: "One-Bedroom Suite", rate: 4400, sleeps: 3, desc: "Separate bedroom, full living room, and a kitchen you can cook properly in." }
    ]
  }
];

const STAY_LENGTHS = [
  { months: 1, label: "1 month" },
  { months: 2, label: "2 months" },
  { months: 3, label: "3 months" },
  { months: 4, label: "4 months" },
  { months: 6, label: "6 months" },
  { months: 12, label: "12 months" }
];

const STORAGE_KEY = "amalhood.stay";
const APPLICATION_KEY = "amalhood.application";

const money = (n) => "$" + Number(n).toLocaleString("en-US");

function getHotel(id) {
  return HOTELS.find((h) => h.id === id) || null;
}

function saveSelection(selection) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
}

function loadSelection() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || null;
  } catch (err) {
    return null;
  }
}

function saveApplication(application) {
  localStorage.setItem(APPLICATION_KEY, JSON.stringify(application));
}

function loadApplication() {
  try {
    return JSON.parse(localStorage.getItem(APPLICATION_KEY)) || null;
  } catch (err) {
    return null;
  }
}

function makeReference() {
  const d = new Date();
  const stamp = String(d.getFullYear()).slice(2) +
    String(d.getMonth() + 1).padStart(2, "0") +
    String(d.getDate()).padStart(2, "0");
  const tail = Math.floor(1000 + Math.random() * 9000);
  return "AH-" + stamp + "-" + tail;
}

function addMonths(dateString, months) {
  if (!dateString) return "";
  const start = new Date(dateString + "T00:00:00");
  if (isNaN(start)) return "";
  const end = new Date(start);
  end.setMonth(end.getMonth() + Number(months));
  return end.toISOString().slice(0, 10);
}

function prettyDate(dateString) {
  if (!dateString) return "—";
  const d = new Date(dateString + "T00:00:00");
  if (isNaN(d)) return "—";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

/* Earliest check-in is a week out — gives the team time to place and screen. */
function earliestCheckIn() {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toISOString().slice(0, 10);
}

/* Progress rail. Steps follow the full journey so a guest always sees what is ahead. */
const JOURNEY = [
  "Choose your stay",
  "Your details",
  "Verification",
  "Approval",
  "Agreement",
  "Payment",
  "Confirmed"
];

function renderProgress(el, currentIndex) {
  if (!el) return;
  el.innerHTML = JOURNEY.map((label, i) => {
    const state = i < currentIndex ? "is-done" : i === currentIndex ? "is-current" : "";
    return (
      '<li class="progress-step ' + state + '">' +
        '<span class="progress-dot">' + (i < currentIndex ? "&#10003;" : i + 1) + "</span>" +
        '<span class="progress-label">' + label + "</span>" +
      "</li>"
    );
  }).join("");
  el.setAttribute("aria-label", "Step " + (currentIndex + 1) + " of " + JOURNEY.length + ": " + JOURNEY[currentIndex]);
}
