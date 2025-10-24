const apiKey = "da35b54c43a8ae9e73e0b654cb2427eb"; // Replace with your OpenWeatherMap API key
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", () => {
    const city = document.getElementById("city").value.trim();
    if(city === "") {
        alert("Please enter a city name.");
        return;
    }
    fetchWeather(city);
});

async function fetchWeather(city) {
    weatherInfo.innerHTML = "<p>Loading...</p>";
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        if(!response.ok) throw new Error("City not found");
        const data = await response.json();
        displayWeather(data);
    } catch(error) {
        weatherInfo.innerHTML = `<p>${error.message}</p>`;
    }
}

function displayWeather(data) {
    weatherInfo.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon">
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
    `;
}
