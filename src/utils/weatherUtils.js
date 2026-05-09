export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

// export const getWeatherBackground = (condition) => {
//   switch (condition) {
//     case "Clouds":
//       return "from-sky-400 via-slate-400 to-gray-500";

//     case "Rain":
//       return "from-sky-700 via-blue-800 to-indigo-900";

//     case "Clear":
//       return "from-cyan-400 via-blue-400 to-indigo-500";

//     case "Snow":
//       return "from-sky-100 via-cyan-100 to-blue-200";

//     case "Thunderstorm":
//       return "from-gray-800 via-slate-900 to-black";

//     case "Drizzle":
//       return "from-cyan-500 via-sky-500 to-blue-600";

//     case "Mist":
//     case "Fog":
//       return "from-slate-300 via-gray-400 to-slate-500";

//     default:
//       return "from-cyan-400 via-blue-500 to-indigo-600";
//   }
// };

// second version with more vibrant colors and better gradients
// export const getWeatherBackground = (condition) => {
//   switch (condition) {
//     case "Clear":
//       return "from-yellow-300 via-orange-300 to-pink-400";

//     case "Clouds":
//       return "from-cyan-300 via-blue-300 to-indigo-400";

//     case "Rain":
//       return "from-blue-500 via-indigo-500 to-purple-600";

//     case "Snow":
//       return "from-cyan-100 via-sky-100 to-blue-200";

//     default:
//       return "from-pink-300 via-cyan-300 to-blue-400";
//   }
// };

// third version with even more vibrant colors and smoother gradients
// export const getWeatherBackground = (condition) => {
//   switch (condition) {
//     case "Clear":
//       return "from-yellow-300 via-orange-300 to-pink-400";

//     case "Clouds":
//       return "from-cyan-300 via-blue-300 to-indigo-400";

//     case "Rain":
//       return "from-blue-500 via-indigo-500 to-purple-600";

//     case "Snow":
//       return "from-cyan-100 via-sky-100 to-blue-200";

//     default:
//       return "from-pink-300 via-cyan-300 to-blue-400";
//   }
// };

export const getWeatherBackground = (condition, isDay = true) => {
  // switch (condition) {
  //   case "Clear":
  //     return "from-blue-300 via-sky-300 to-cyan-200";

  //   case "Clouds":
  //     return "from-slate-200 via-sky-200 to-blue-300";

  //   case "Rain":
  //     return "from-sky-600 via-blue-700 to-indigo-800";

  //   case "Snow":
  //     return "from-slate-100 via-blue-100 to-cyan-100";

  //   default:
  //     return "from-sky-300 via-cyan-300 to-blue-400";
  // }

 const baseLight = {
    Clear: "from-sky-200 via-blue-200 to-cyan-100",
    Clouds: "from-slate-200 via-blue-100 to-sky-200",
    Rain: "from-slate-300 via-blue-200 to-indigo-300",
    Snow: "from-slate-100 via-blue-100 to-cyan-50",
    Thunderstorm: "from-slate-400 via-gray-500 to-slate-700",
    Drizzle: "from-sky-200 via-blue-200 to-indigo-200",
    Mist: "from-gray-200 via-slate-200 to-blue-100",
    Fog: "from-gray-300 via-slate-300 to-gray-400",
  };

  const baseDark = {
    // Clear: "from-slate-900 via-blue-900 to-indigo-900",
    // Clouds: "from-slate-800 via-gray-900 to-black",
        // Clouds (light mode - default safe UI)
        Clouds:
       
        "from-blue-300 via-sky-400 to-indigo-300",
        
    Rain: "from-slate-900 via-blue-900 to-black",
    Snow: "from-slate-800 via-slate-900 to-black",
    Thunderstorm: "from-black via-slate-900 to-black",
    Drizzle: "from-slate-900 via-blue-900 to-black",
    Mist: "from-slate-900 via-gray-900 to-black",
    Fog: "from-black via-gray-900 to-black",
  };

  return isDay ? baseLight[condition] : baseDark[condition];
};



export const getAccentColor = (condition) => {
  switch (condition) {
    case "Clear":
      return "text-yellow-200";
    case "Rain":
      return "text-blue-200";
    case "Snow":
      return "text-cyan-100";
    case "Thunderstorm":
      return "text-purple-200";
    default:
      return "text-sky-100";
  }
};

export const isDayTime = (weather) => {
  const now = Date.now() / 1000;
  return now > weather.sys.sunrise && now < weather.sys.sunset;
};


export const getTempMood = (temp) => {
  if (temp <= 10) return "cold";
  if (temp <= 25) return "mild";
  return "hot";
};


export const getAQILabel = (aqi) => {
  switch (aqi) {
    case 1:
      return "Good 🌿";

    case 2:
      return "Fair 🍃";

    case 3:
      return "Moderate 🌤️";

    case 4:
      return "Poor 🌫️";

    case 5:
      return "Very Poor 🚨";

    default:
      return "Unknown";
  }
};
