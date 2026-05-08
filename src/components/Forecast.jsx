const Forecast = ({ forecast }) => {
  if (!forecast || !forecast.list) {
    return null;
  }

  const dailyForecast = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00"),
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-8 cursor-pointer">
      {dailyForecast.map((day) => (
        <div
          key={day.dt}
          className="
          bg-white/15 backdrop-blur-lg rounded-2xl p-4
          text-white text-center flex flex-col items-center justify-between
          min-h-[180px] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-2xl active:scale-95"
        >
          <p
            className="
            text-sm
            uppercase
            tracking-wider
            text-white/80
            font-semibold
          "
          >
            {new Date(day.dt_txt).toLocaleDateString("en-US", {
              weekday: "short",
            })}
          </p>

          <img
            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
            alt={day.weather[0].description}
            className="mx-auto shrink-0"
          />

          <p className="text-2xl font-black tracking-tight">
            {Math.round(day.main.temp)}°C
          </p>
        </div>
      ))}
    </div>
  );
};

export default Forecast;
