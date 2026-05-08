import { WiHumidity, WiStrongWind } from "react-icons/wi";
import { motion } from "framer-motion";
import { formatTime } from "../utils/weatherUtils";

const WeatherCard = ({ weather }) => {

  const shouldReduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const iconCode = weather.weather[0].icon;

  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  const sunrise = formatTime(weather.sys.sunrise);

  const sunset = formatTime(weather.sys.sunset);

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 30 }
      }

      animate={
        shouldReduceMotion
          ? {}
          : { opacity: 1, y: 0 }
      }

      transition={{ duration: 0.5 }}
      className="
        mt-6
        rounded-3xl
        bg-white/15
        backdrop-blur-lg
        shadow-2xl
        border border-white/30
        p-8
        text-white
        hover:-translate-y-1
        hover:scale-[1.01]
        hover:shadow-[0_20px_60px_rgba(255,255,255,0.15)]
        transition-all
        duration-500
      "
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2
            className="
             text-4xl sm:text-5xl md:text-6xl
              font-black
              tracking-tight
            "
          >
            {weather.name}
          </h2>

          <p
            className="
              text-4xl sm:text-5xl md:text-6xl
              font-black
              mt-4
              leading-none
            "
          >
            {Math.round(weather.main.temp)}°
          </p>

          <p
            className="
              capitalize
              text-lg
              text-white/80
              mt-3
              tracking-wide
            "
          >
            {weather.weather[0].description}
          </p>
        </div>

        <img
          src={iconUrl}
          alt={weather.weather[0].description}
          className="
            w-32
            h-32
            drop-shadow-2xl
          "
        />
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-between mt-10">
        <div className="flex items-center gap-3">
          <WiHumidity size={40} />

          <div>
            <p className="text-sm text-white/80">Humidity</p>

            <p className="text-xl font-bold">{weather.main.humidity}%</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <WiStrongWind size={40} />

          <div>
            <p className="text-sm text-white/80">Wind Speed</p>

            <p className="text-xl font-bold">{weather.wind.speed} km/h</p>
          </div>
        </div>
      </div>

      <div
        className="
          flex
          justify-between
          mt-10
          pt-6
          border-t border-white/30
        "
      >
        <div>
          <p className="text-sm text-white/80">Sunrise</p>

          <p className="text-lg font-semibold">{sunrise}</p>
        </div>

        <div>
          <p className="text-sm text-white/80">Sunset</p>

          <p className="text-lg font-semibold">{sunset}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;
