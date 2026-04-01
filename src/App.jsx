import { useState } from "react";
import SearchBar from "./Components/SearchBar"
import WeatherCard from "./components/WeatherCard";
import Loading from "./Components/Loading";
import Error from "./Components/Error";
import getWeatherData from "./WeatherApi/WeatherApi";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await getWeatherData(city);
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/16709940/pexels-photo-16709940.jpeg')`,
            }}>
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">
          Weather Dashboard
        </h1>

        <SearchBar 
        city={city} setCity={setCity} onSearch={handleSearch} />

        {loading && <Loading />}
        {error && <Error message={error} />}
        {weather && <WeatherCard data={weather} />}
      </div>
    </div>
  );
}

export default App;
