const weatherList = [
  {
    city: "Kyiv",
    temp: -11,
    desc: "Very Cold",
    icon: "",
    humidity: 78,
  },
  {
    city: "Lviv",
    weather: "Cloudy",
    temp: 22,
    desc: "Mostly cloudy with a chance of light rain in the evening.",
    icon: "",
    humidity: 72,
  },
  {
    city: "Odesa",
    weather: "Clear",
    temp: 30,
    desc: "Hot and clear weather, perfect for spending time at the beach.",
    icon: "",
    humidity: 61,
  },
  {
    city: "Kharkiv",
    weather: "Rainy",
    temp: 20,
    desc: "Cool weather with moderate rain throughout the day.",
    icon: "",
    humidity: 84,
  },
  {
    city: "Dnipro",
    weather: "Sunny",
    temp: 27,
    desc: "Warm and sunny weather throughout the day.",
    icon: "",
    humidity: 55,
  },
  {
    city: "Vinnytsia",
    weather: "Cloudy",
    temp: 22,
    desc: "Mostly cloudy with mild temperatures.",
    icon: "",
    humidity: 68,
  },
  {
    city: "Poltava",
    weather: "Rainy",
    temp: 19,
    desc: "Cool weather with light rain throughout the day.",
    icon: "",
    humidity: 81,
  },
  {
    city: "Chernihiv",
    weather: "Partly Cloudy",
    temp: 24,
    desc: "Mild weather with clouds and occasional sunshine.",
    icon: "",
    humidity: 64,
  },
]


export function getRandomWeather(){
    const random = Math.floor(Math.random() * weatherList.length);
    return weatherList[random];
}