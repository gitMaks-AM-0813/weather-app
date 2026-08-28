import renderWeather from './render.js';
import { getRandomWeather } from './weather.js';
import { getAdvice } from './advice.js';
import { humidity } from './humidity.js';
const refreshBtn = document.querySelector("[data-refresh-button]");
const adviceElement = document.querySelector("[data-advice]");
const humidityElement = document.querySelector("[data-humidity]");
refreshBtn.addEventListener('click', () => {
    const newWeather = getRandomWeather();
    renderWeather(newWeather);
    adviceElement.textContent = getAdvice(newWeather.temp);
    humidityElement.textContent = humidity(newWeather.humidity);
});