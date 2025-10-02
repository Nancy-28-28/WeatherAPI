const apiKey = "3a581c64eae94207ab2160835252909";

async function getWeather() {
  const location = document.getElementById("locationInput").value;
  const resultDiv = document.getElementById("result");
  const forecastDiv = document.getElementById("forecast");
  const loader = document.getElementById("loader");

  if (!location) {
    resultDiv.innerHTML = "⚠️ Please enter a location!";
    return;
  }

  resultDiv.innerHTML = "";
  forecastDiv.innerHTML = "";
  loader.style.display = "block";

  const url = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=5&aqi=yes&alerts=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    loader.style.display = "none";

    // Dynamic background
    const condition = data.current.condition.text.toLowerCase();
    if (condition.includes("sun")) {
      document.body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
    } else if (condition.includes("rain")) {
      document.body.style.background = "linear-gradient(to right, #00c6ff, #0072ff)";
    } else if (condition.includes("cloud")) {
      document.body.style.background = "linear-gradient(to right, #757f9a, #d7dde8)";
    } else if (condition.includes("snow")) {
      document.body.style.background = "linear-gradient(to right, #e6f0ff, #cce0ff)";
    } else {
      document.body.style.background = "linear-gradient(to right, #2193b0, #6dd5ed)";
    }

    // Current Weather
    resultDiv.innerHTML = `
      <h3>${data.location.name}, ${data.location.country}</h3>
      <img src="https:${data.current.condition.icon}" alt="weather icon" />
      <p>🌡 Temperature: <b>${data.current.temp_c}°C</b></p>
      <p>☁ Condition: ${data.current.condition.text}</p>
      <p>💧 Humidity: ${data.current.humidity}%</p>
      <p>💨 Wind: ${data.current.wind_kph} kph</p>
      <p>🌅 Sunrise: ${data.forecast.forecastday[0].astro.sunrise} | 🌇 Sunset: ${data.forecast.forecastday[0].astro.sunset}</p>
    `;

    // 5-day Forecast
    forecastDiv.innerHTML = "<h4>5-Day Forecast</h4>";
    data.forecast.forecastday.forEach(day => {
      forecastDiv.innerHTML += `
        <div class="forecast-card">
          <p>${day.date}</p>
          <img src="https:${day.day.condition.icon}" alt="icon" width="50"/>
          <p>${day.day.avgtemp_c}°C</p>
          <p>${day.day.condition.text}</p>
        </div>
      `;
    });

  } catch (error) {
    loader.style.display = "none";
    resultDiv.innerHTML = "❌ Error: " + error.message;
  }
}
