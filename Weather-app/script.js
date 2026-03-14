document.addEventListener("DOMContentLoaded", function () {

    const apiKey = "a1b2c3d4e5f6";
    const apiUrl = "https://api.weatherapi.com/v1/current.json";

    const searchBox = document.querySelector(".search-box");

    const weatherTemp = document.querySelector(".temp");
    const weatherDesc = document.querySelector(".weather-desc");
    const locationElem = document.querySelector(".location");
    const humidityElem = document.querySelector(".humidity .value");
    const windElem = document.querySelector(".wind .value");

    async function fetchWeather(city) {

        try {

            const response = await fetch(`${apiUrl}?key=${apiKey}&q=${city}&aqi=no`);

            if (!response.ok) {
                throw new Error("City not found");
            }

            const data = await response.json();

            updateWeatherUI(data);

        } catch (error) {

            alert("Error fetching weather data");
            console.log(error);

        }

    }

    function updateWeatherUI(data) {

        weatherTemp.textContent = `${data.current.temp_c}°C`;

        weatherDesc.textContent = data.current.condition.text;

        locationElem.textContent = `${data.location.name}, ${data.location.country}`;

        humidityElem.textContent = `${data.current.humidity}%`;

        windElem.textContent = `${data.current.wind_kph} km/h`;

    }

    searchBox.addEventListener("keypress", function (e) {

        if (e.key === "Enter") {

            const city = searchBox.value.trim();

            if (city !== "") {
                fetchWeather(city);
            }

        }

    });

    // default weather
    fetchWeather("Delhi");

});