import "./WeatherCard.css";

const weatherIcons = {
  0: { icon: "☀️", text: "Clear sky" },
  1: { icon: "🌤️", text: "Mainly clear" },
  2: { icon: "⛅", text: "Partly cloudy" },
  3: { icon: "☁️", text: "Overcast" },

  45: { icon: "🌫️", text: "Fog" },
  48: { icon: "🌫️", text: "Depositing rime fog" },

  51: { icon: "🌦️", text: "Light drizzle" },
  53: { icon: "🌦️", text: "Moderate drizzle" },
  55: { icon: "🌦️", text: "Dense drizzle" },

  56: { icon: "🌧️", text: "Light freezing drizzle" },
  57: { icon: "🌧️", text: "Dense freezing drizzle" },

  61: { icon: "🌧️", text: "Slight rain" },
  63: { icon: "🌧️", text: "Moderate rain" },
  65: { icon: "🌧️", text: "Heavy rain" },

  66: { icon: "🌧️", text: "Light freezing rain" },
  67: { icon: "🌧️", text: "Heavy freezing rain" },

  71: { icon: "❄️", text: "Slight snowfall" },
  73: { icon: "❄️", text: "Moderate snowfall" },
  75: { icon: "❄️", text: "Heavy snowfall" },

  77: { icon: "🌨️", text: "Snow grains" },

  80: { icon: "🌦️", text: "Slight rain showers" },
  81: { icon: "🌧️", text: "Moderate rain showers" },
  82: { icon: "🌧️", text: "Violent rain showers" },

  85: { icon: "🌨️", text: "Slight snow showers" },
  86: { icon: "🌨️", text: "Heavy snow showers" },

  95: { icon: "⛈️", text: "Thunderstorm (slight/moderate)" },
  96: { icon: "⛈️", text: "Thunderstorm with slight hail" },
  99: { icon: "⛈️", text: "Thunderstorm with heavy hail" },
};

export default function WeatherCard({
  date,
  minTemp,
  maxTemp,
  weatherCode,
  rainProb,
  windSpeed,
  precipitationSum,
}) {
  const formattedDate = new Date(date).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  const weather = weatherIcons[weatherCode] || {
    icon: "*",
    text: "Unknown",
  };

  return (
    <div className="weather-card">
      <h3>{formattedDate}</h3>

      <div className="main-icon">{weather.icon}</div>
      <p className="weather-desc">{weather.text}</p>

      <p className="temp">
        {Math.round(maxTemp)}°C / {Math.round(minTemp)}°
      </p>

      <p className="details">
        Rain chance: {rainProb}% <br />
        <span className="spacer" />
        Wind: {Math.round(windSpeed)} km/h <br />
        <span className="spacer" />
        Precipitation: {precipitationSum.toFixed(1)} mm
      </p>
    </div>
  );
}
