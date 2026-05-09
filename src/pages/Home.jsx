import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import SkeletonCard from "../components/SkeletonCard";
import SkeletonForecast from "../components/SkeletonForecast";
import { getWeather, getForecast, getAirQuality } from "../services/weatherApi";

import WeatherEffects from "../components/WeatherEffects";


import {
  getWeatherBackground,
  isDayTime,
  getAQILabel,
  getAccentColor,
  getTempMood,
} from "../utils/weatherUtils";

import useLocalStorage from "../hooks/useLocalStorage";

import Forecast from "../components/Forecast";

import toast from "react-hot-toast";

import { MAX_HISTORY } from "../constants/ui";

import { motion } from "framer-motion";

const Home = () => {
  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);

  const [forecast, setForecast] = useState(null);

  const [history, setHistory] = useLocalStorage("weatherHistory", []);

  const [airQuality, setAirQuality] = useState(null);

  const [darkMode, setDarkMode] = useState(false);

  const isDay = weather ? isDayTime(weather) : true;

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      toast.dismiss();

      const data = await getWeather(city);
      const forecastData = await getForecast(city);

      const aqiData = await getAirQuality(data.coord.lat, data.coord.lon);

      setAirQuality(aqiData);

      // weather API error handling
      if (data.cod !== 200) {
        toast.error(data.message);
        setWeather(null);
        setForecast(null);
        return;
      }

      // forecast API error handling
      if (forecastData.cod !== "200") {
        toast.error("Forecast not found");
        setForecast(null);
        return;
      }

      setWeather(data);
      setForecast(forecastData);
    } catch {
      toast.error("Unable to fetch weather data. Please try again.");
    } finally {
      setLoading(false);
    }

    setHistory((prev) =>
      [city, ...prev.filter((item) => item !== city)].slice(0, MAX_HISTORY),
    );
  };

  const fetchCurrentLocationWeather = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          setLoading(true);

          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${import.meta.env.VITE_WEATHER_API_KEY}&units=metric`,
          );

          const data = await response.json();

          setWeather(data);
        } catch {
          toast.error("Unable to fetch location weather");
        } finally {
          setLoading(false);
        }
      },
      () => {
        toast.error("Location permission denied");
      },
    );
  };

  useEffect(() => {
    fetchCurrentLocationWeather();
  }, []);

  return (
    <main
      className={`relative min-h-screen overflow-hidden transition-all duration-1000 ease-in-out py-6 sm:py-10
                ${
                  darkMode
                    ? "bg-gradient-to-br from-slate-900 via-gray-900 to-black"
                    : `bg-gradient-to-br 
                    
                    ${
                      weather
                        ? getWeatherBackground(weather.weather[0].main, isDay)
                        : "from-cyan-300 via-sky-400 to-blue-500"
                    }`
                } flex justify-center items-center p-4`}
    >
      <div
        className="
          absolute inset-0
          bg-gradient-to-b from-white/20 via-white/5 to-black/20
          backdrop-blur-3xl
          pointer-events-none
          z-0
        "
      />

            {/* 🌦️ NEW: Weather atmosphere layer */}
      {weather && (
        <WeatherEffects condition={weather.weather[0].main} />
      )}

      <div className="relative z-10 w-full max-w-4xl px-2 sm:px-4">
        <div className="text-center mb-8">
          <h1
            className="
            text-4xl sm:text-5xl md:text-6xl
              font-black
              text-white
              tracking-tight
            "
          >
            Atmos
          </h1>

          <p
            className="
              text-white/80
              mt-3
              text-lg
            "
          >
            Real-time weather intelligence
          </p>
        </div>

        <SearchBar onSearch={handleSearch} />

        <button
          aria-label="Toggle Dark Mode"
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-5 right-5
                     bg-white/15 px-4 py-2 rounded-xl text-white
                     focus:outline-none focus:ring-4 focus:ring-white/40"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        <div className="flex flex-col justify-center sm:justify-start sm:flex-row flex-wrap mt-4 cursor-pointer gap-2">
          {history.map((item) => (
            <button
              key={item}
              onClick={() => handleSearch(item)}
              aria-label={`Search weather for ${item}`}
              className="
              bg-white/15
              px-4
              py-2
              rounded-full
              text-white
              text-sm
              font-medium
              backdrop-blur-md
              hover:bg-white/30
              hover:-translate-y-0.5
              hover:shadow-lg
              active:scale-95
              transition-all
              duration-300
              focus:outline-none
              focus:ring-4
              focus:ring-white/40
            "
            >
              {item}
            </button>
          ))}
        </div>

        {!weather && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="
              text-center
              text-white
              mt-16
            "
          >
            <h2
              className="
                text-3xl
                md:text-4xl
                font-bold
                tracking-tight
              "
            >
              Search for any city 🌍
            </h2>

            <p
              className="
                mt-4
                text-white/80
                text-lg
              "
            >
              Real-time weather, forecasts, and atmospheric insights
            </p>
          </motion.div>
        )}

        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonForecast />
          </>
        ) : (
          <>
            {weather && <WeatherCard weather={weather} />}
            {forecast && <Forecast forecast={forecast} />}
          </>
        )}

        {airQuality && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="
                        mt-4
                        bg-white/15
                        backdrop-blur-lg
                        rounded-2xl
                        p-4
                        text-white
                        "
          >
            <p className="text-lg text-center sm:text-left font-bold tracking-wide">
              Air Quality: {getAQILabel(airQuality.list[0].main.aqi)}
            </p>
          </motion.div>
        )}
      </div>
    </main>
  );
};

export default Home;
