const apiKey = "3c17e91547a51805210e5973ce7d3fe5"; 
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("weatherResult");

  if (!city) {
    resultDiv.innerHTML = "⚠️ Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      resultDiv.innerHTML = "❌ City not found.";
    } else {
      const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

      resultDiv.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="${icon}" alt="Weather Icon">
        <p class="temperature">🌡 ${data.main.temp}°C</p>
        <p class="details">☁ ${data.weather[0].description}</p>
        <p class="details">💨 Wind: ${data.wind.speed} m/s</p>
        <p class="details">💧 Humidity: ${data.main.humidity}%</p>
      `;
    }
  } catch (error) {
    resultDiv.innerHTML = "⚠️ Error fetching data.";
  }
}
