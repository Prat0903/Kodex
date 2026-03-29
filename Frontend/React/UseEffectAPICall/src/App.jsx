import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  let [cityName, setCityName] = useState(null);
  let [weatherData, setWeatherData] = useState(null);
  let [coordinates, setCoordinates] = useState(null);
  let [isLoading, setIsLoading] = useState(false);

  let getCoordintes = async (city) => {
    let res = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`,
    );

    // console.log(res.data.results[0]);
    setCoordinates(res.data.results[0]);
  };

  let fetchWeatherData = async () => {
    try {
      let res = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current_weather=true`,
      );
      console.log(res.data);
      setWeatherData(res.data.current_weather.temperature);
    } catch (error) {
      console.log("Error while fetching data: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  let handleClick = () => {
    setWeatherData(null);
    getCoordintes(cityName);
    setIsLoading(true);
  };

  useEffect(() => {
    if (coordinates) {
      fetchWeatherData();
    }
  }, [coordinates]);

  return (
    <div className="px-5 py-10 flex flex-col justify-center items-center gap-5">
      <input
        onChange={(e) => {
          setCityName(e.target.value);
        }}
        className="w-64 border px-3 py-2 rounded-md border-gray-300 outline-none"
        type="text"
        placeholder="Enter a location"
      />
      <button
        onClick={handleClick}
        className="px-4 py-2 bg-amber-400 cursor-pointer rounded-lg"
      >
        Get Temperature
      </button>
      {isLoading && <h1 className="text-2xl font-semibold">Loading...</h1>}
      {weatherData && (
        <h1 className="text-2xl font-semibold">Temperature is {weatherData}</h1>
      )}
    </div>
  );
};

export default App;
