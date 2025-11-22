// Your OpenWeatherMap API Key
const apiKey = "db55a525fda1a382a3131b2a1a3c41a6";

let chart;

// MAIN FUNCTION: fetches weather data
async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    // Stretch challenge: error handling
    if (!response.ok) {
      throw new Error("City not found. Please try again.");
    }

    const data = await response.json();
    displayWeather(data);
    displayChart(data);

  } catch (error) {
    document.getElementById("weatherResult").innerHTML =
      `<p style="color:red;">Error: ${error.message}</p>`;
  }
}

// DISPLAY BASIC WEATHER DETAILS
function displayWeather(data) {
  const current = data.list[0];
  const temp = current.main.temp;
  const humidity = current.main.humidity;
  const wind = current.wind.speed;
  const desc = current.weather[0].description;

  document.getElementById("weatherResult").innerHTML = `
    <h2>${data.city.name}</h2>
    <p><strong>Temperature:</strong> ${temp}°C</p>
    <p><strong>Condition:</strong> ${desc}</p>
    <p><strong>Humidity:</strong> ${humidity}%</p>
    <p><strong>Wind Speed:</strong> ${wind} m/s</p>
  `;
}

// CREATE THE TEMPERATURE TREND GRAPH
function displayChart(data) {
  const temps = data.list.slice(0, 5).map(item => item.main.temp);
  const labels = ["Now", "3h", "6h", "9h", "12h"];

  // Destroy previous chart if it exists
  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("tempChart"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Temperature (°C)",
        data: temps,
        borderWidth: 2
      }]
    }
  });
}