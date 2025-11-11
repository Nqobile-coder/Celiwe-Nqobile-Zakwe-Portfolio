// =====================
// ✨ Typing Text Effect (Only for index.html)
// =====================
const typedText = document.getElementById("typed-text");

if (typedText) {
  const textArray = [
    "Front-End Developer",
    "Social Media Manager",
    "Creative Technologist",
  ];
  let index = 0,
    charIndex = 0;

  function type() {
    if (charIndex < textArray[index].length) {
      typedText.textContent += textArray[index].charAt(charIndex);
      charIndex++;
      setTimeout(type, 100);
    } else {
      setTimeout(erase, 2000);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedText.textContent = textArray[index].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, 50);
    } else {
      index = (index + 1) % textArray.length;
      setTimeout(type, 500);
    }
  }

  document.addEventListener("DOMContentLoaded", type);
}
// =====================
// ✨ Reveal Sections on Scroll
// =====================
document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade-section");

  const appearOptions = {threshold: 0.1};

  const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach((fader) => appearOnScroll.observe(fader));
});

// 🌦️ WEATHER APP LOGIC
const apiKey = "4a3a81a4da186ae1c6d9eca26a3cb4ec";

const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeather");
const resultDiv = document.getElementById("weatherResult");
const cityDisplay = document.getElementById("weatherCity");
const tempDisplay = document.getElementById("weatherTemp");
const descDisplay = document.getElementById("weatherDesc");
const iconDisplay = document.getElementById("weatherIcon");
const spinner = document.getElementById("loadingSpinner");
const themeToggle = document.getElementById("themeToggle");

// 🌤️ Fetch weather data from API
async function fetchWeather(cityName) {
  spinner.classList.remove("d-none");
  cityDisplay.textContent = "";
  tempDisplay.textContent = "";
  descDisplay.textContent = "";
  iconDisplay.className = "";
  resultDiv.classList.add("hidden");

  try {
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        cityName
      )}&units=metric&appid=${apiKey}`
    );

    if (!weatherRes.ok) throw new Error("City not found");

    const data = await weatherRes.json();

    cityDisplay.textContent = `${data.name}, ${data.sys.country}`;
    tempDisplay.textContent = `🌡️ ${Math.round(data.main.temp)}°C`;
    descDisplay.textContent = data.weather[0].description;

    // Determine icon
    const mainWeather = data.weather[0].main.toLowerCase();
    let iconClass = "bi-cloud";
    if (mainWeather.includes("clear")) iconClass = "bi-sun";
    else if (mainWeather.includes("cloud")) iconClass = "bi-clouds";
    else if (mainWeather.includes("rain")) iconClass = "bi-cloud-rain";
    else if (mainWeather.includes("thunder")) iconClass = "bi-cloud-lightning";
    else if (mainWeather.includes("snow")) iconClass = "bi-snow";
    else if (mainWeather.includes("mist") || mainWeather.includes("fog"))
      iconClass = "bi-cloud-fog";

    // 🎨 Update background image
    updateBackground(mainWeather);

    // 🌀 Display weather icon
    iconDisplay.className = `bi ${iconClass} display-1 mt-3 text-danger`;

    // ✅ Show results
    resultDiv.classList.remove("hidden");
    resultDiv.classList.add("visible");
  } catch (error) {
    cityDisplay.textContent = "City not found 😕";
    resultDiv.classList.remove("hidden");
    resultDiv.classList.add("visible");
    console.error(error);
  } finally {
    spinner.classList.add("d-none");
  }
}

// 🎯 Handle search button
getWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return alert("Please enter a city name 🌍");

  // Add bounce animation
  getWeatherBtn.classList.add("bounce");
  setTimeout(() => getWeatherBtn.classList.remove("bounce"), 600);

  fetchWeather(city);
});

// 🔎 Allow Enter key to trigger search
cityInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") getWeatherBtn.click();
});

// 🌗 Theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// 🌈 Dynamic background
function updateBackground(mainWeather) {
  let bgUrl = "assets/clear-weather.png";
  if (mainWeather.includes("clear")) bgUrl = "assets/sunny-day.png";
  else if (mainWeather.includes("cloud")) bgUrl = "assets/cloudy.png";
  else if (mainWeather.includes("rain")) bgUrl = "assets/rainy-day.png";
  else if (mainWeather.includes("snow")) bgUrl = "assets/snowy.png";
  else if (mainWeather.includes("thunder")) bgUrl = "assets/storm.png";
  else if (mainWeather.includes("mist") || mainWeather.includes("fog"))
    bgUrl = "assets/mist.png";

  document.body.style.backgroundImage = `url('${bgUrl}')`;
}

// 💬 Dynamic placeholder text rotation
const placeholders = [
  "🌞 Search for sunny vibes...",
  "❄️ Looking for snow?",
  "🌧️ What's the weather in Paris?",
  "🌈 Enter your city of dreams...",
];
let i = 0;
setInterval(() => {
  cityInput.setAttribute("placeholder", placeholders[i]);
  i = (i + 1) % placeholders.length;
}, 3000);
// Simple fade-in animation on scroll
const sections = document.querySelectorAll(".fade-section");

const revealOnScroll = () => {
  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
