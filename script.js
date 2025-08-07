async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const apiKey = 'da088b9a77eb9857a08e7d69f14b15fd'; // Your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message);
    }

    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    document.getElementById('result').innerHTML = `
      <img src="${iconUrl}" alt="Weather Icon" class="weather-icon">
      <div class="weather-details">
        <p class="city-name">${data.name}</p>
        <p>Temp: ${data.main.temp}°C</p>
        <p>Feels: ${data.main.feels_like}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>${data.weather[0].description}</p>
      </div>
    `;
  } catch (error) {
    document.getElementById('result').innerHTML = `
      <p style="color: #ffdddd; background: #ff4444; padding: 10px; border-radius: 8px;">
        Error: ${error.message}
      </p>
    `;
  }
}
