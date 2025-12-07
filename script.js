const API_KEY = "633387738b2443759b8161841250612";

const btn = document.getElementById("getWeatherBtn");
const input = document.getElementById("cityInput");
const resultBox = document.getElementById("weatherResult");

/* EVENTS */
btn.addEventListener("click", handleSearch);
input.addEventListener("keydown", (e) => e.key === "Enter" && handleSearch());

/* CONTROLLER */
async function handleSearch() {
    const city = input.value.trim();

    if (!city) {
        showMessage("Please enter a city name", true);
        return;
    }

    showMessage("Fetching weather data...");

    try {
        const data = await fetchWeather(city);
        updateUI(data);
    } catch (err) {
        showMessage(err.message, true);
    }
}

/* API CALL */
async function fetchWeather(city) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;
    const res = await fetch(url);

    if (!res.ok) {
        throw new Error("City not found or invalid request");
    }

    return res.json();
}

/* UI UPDATE */
function updateUI({ location, current }) {
    resultBox.innerHTML = `
        <img src="${current.condition.icon}" alt="${current.condition.text}">
        <h2>${location.name}, ${location.country}</h2>
        <p>🌡 Temperature: <strong>${current.temp_c}°C</strong></p>
        <p>☁ Weather: <strong>${current.condition.text}</strong></p>
        <p>💧 Humidity: <strong>${current.humidity}%</strong></p>
        <p>🌬 Wind: <strong>${current.wind_kph} km/h</strong></p>
    `;
}

/* MESSAGE HANDLER */
function showMessage(text, isError = false) {
    resultBox.innerHTML = `
        <p class="${isError ? "error" : ""}">${text}</p>
    `;
}
