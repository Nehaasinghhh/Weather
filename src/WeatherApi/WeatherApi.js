
const API_KEY = "d0a4e37d59b44b79e4f02ad8b1faab68";
const getWeatherData = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d0a4e37d59b44b79e4f02ad8b1faab68&units=metric`
  );

  if (!response.ok) {
    throw new Error("City not found");
  }

   return  await response.json();
};

export default  getWeatherData ;