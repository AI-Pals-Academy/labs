// script.js — this file controls what the page DOES.

// A list of greetings to cycle through, one per click.
// Each one says "Hello, World" in a language, followed by a name from that language.
const greetings = [
  "Hello, World, Charles!",         // English  (Charles)
  "Hola, Mundo, Sofía!",            // Spanish  (Sofía)
  "Bonjour, le Monde, Amélie!",     // French   (Amélie)
  "नमस्ते, दुनिया, विक्रम!",            // Hindi    (Vikram)
  "নমস্কার, পৃথিবী, অনিতা!",          // Bengali  (Anita)
  "வணக்கம், உலகம், கார்த்திக்!",       // Tamil    (Karthik)
  "Ciao, Mondo, Marco!",            // Italian  (Marco)
  "こんにちは、世界、ハルトさん！",     // Japanese (Haruto)
];

// Remember which greeting we're showing. 0 means the first one in the list.
let current = 0;

// Find the heading and the button on the page using their ids from index.html.
const heading = document.getElementById("greeting");
const button = document.getElementById("change-button");

// When the button is clicked, run this function.
button.addEventListener("click", function () {
  // Move to the next greeting. The % (remainder) wraps back to 0 after the last one.
  current = (current + 1) % greetings.length;

  // Put the new greeting into the heading.
  heading.textContent = greetings[current];
});


// ---------- Dark mode ----------

// Find the dark mode button.
const themeToggle = document.getElementById("theme-toggle");

// Turn dark mode on (true) or off (false), and update the button to match.
function setDarkMode(isDark) {
  // Add the "dark" class to <body> if isDark is true, remove it if false.
  // style.css swaps all the colors when this class is there.
  document.body.classList.toggle("dark", isDark);

  // Show a sun in dark mode (click to go light) and a moon in light mode.
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

// When the page loads, pick the starting mode:
// 1. If the visitor chose before, localStorage remembers it ("dark" or "light").
//    localStorage is a small storage box in the browser that survives reloads.
// 2. If not, follow the device's own setting (phones and computers can be set to dark).
const savedTheme = localStorage.getItem("theme");
const deviceIsDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setDarkMode(savedTheme === "dark" || (savedTheme === null && deviceIsDark));

// When the button is clicked (or tapped on a phone), flip the mode and remember it.
themeToggle.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark"); // the opposite of now
  setDarkMode(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
