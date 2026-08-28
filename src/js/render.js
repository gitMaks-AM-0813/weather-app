const cityEl = document.querySelector("[data-city]")
const iconEl = document.querySelector("[data-icon]")
const tempEl = document.querySelector("[data-temperature]")
const descEl = document.querySelector("[data-description]")

export default function renderWeather(newWeather)
 {
    cityEl.textContent = newWeather.city;
    iconEl.textContent = newWeather.icon;
    tempEl.textContent = newWeather.temp;
    descEl.textContent = newWeather.desc;
};