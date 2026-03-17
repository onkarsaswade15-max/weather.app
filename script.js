let button = document.querySelector(".search button");
let inputBox = document.querySelector(".search input");
let tempHeading = document.querySelector(".weather h1");
let cityHeading = document.querySelector(".weather h2");
let HumedityText = document.querySelector(".humidity");
let windText = document.querySelector(".wind");
let weatherIcon = document.querySelector(".weather-icon");
// let city = "mumbai"

async function checkWeather(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=61e11392480a88a459f7210d1c11b4ed`
  );
  let data = await response.json();
  console.log(data);
  // tempHeading.textContent=data.main.temp + '°C'
  tempHeading.textContent = Math.round(data.main.temp - 273.15) + "°C";
  cityHeading.textContent = data.name;
  HumedityText.textContent = data.main.humidity + "% ";
  windText.textContent = data.wind.speed + " km/hr";

  let weatherStatus = data.weather[0].main;
  if (weatherStatus == "Clouds") {
    weatherIcon.setAttribute("src", "./images/clouds.png");
  } else if (weatherStatus == "Clear") {
    weatherIcon.setAttribute("src", "./images/clear.png");
  } else if (weatherStatus == "Rain") {
    weatherIcon.setAttribute("src", "./images/rain.png");
  } else if (weatherStatus == "Drizzle") {
    weatherIcon.setAttribute("src", "./images/drizzle.png");
  } else if (weatherStatus == "Mist") {
    weatherIcon.setAttribute("src", "./images/mist.png");
  } else if (weatherStatus == "Snow") {
    weatherIcon.setAttribute("src", "./images/snow.png");
  } else {
    weatherIcon.setAttribute("src", "./images/clear.png");
  }
}

button.addEventListener("click", function () {
  checkWeather(inputBox.value);
  console.log(hello);
});
