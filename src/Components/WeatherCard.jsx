const WeatherCard = ({data}) => {
    return (
        <div className="mt-4 p-4 bg-gray-100 rounded-xl
        text-center ">
            <h2 className="text-2xl font-bold text-gray-800">
                {data.name}
  </h2>

<p className="text-gray-600 mt-2">
    Temp: {data.main.temp}°C
    </p>
    <p className="text-gray-600 mt-2">
    Humidity : {data.main.humidity}%
    </p>

    <p  className="text-gray-600 mt-2"> 
     Condition: {data.weather[0].description}
    </p>
        </div>
    )
};
export default WeatherCard;