import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import WeatherCard from "../components/WeatherCard";
import Loader from "../components/Loader";
import {reverseGeocode} from "../hooks/place.js";
import "./DashboardPage.css";

export default function DashboardPage() {
  const [, , removeCookie] = useCookies(["auth"]);
  const [location, setLocation] = useState(null);
  const [place, setPlace] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();


  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(success, error);
    } else {
      setDefaultLocation();
    }
  }, []);

async function success(position) {
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;
  setPlace(await reverseGeocode(latitude, longitude))
  console.log("User location:", latitude, longitude);
  setLocation({ latitude, longitude });
  }

  function error() {
    setDefaultLocation();
  }

  function setDefaultLocation() {
    setPlace("Kyiv (Ukraine)");
    setLocation({ latitude: 50.4504, longitude: 30.5245 });
  }

  useEffect(() => {
    if (location) {
      const { latitude, longitude } = location;
      setIsLoading(true);

      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum,precipitation_probability_max,wind_speed_10m_max`
      )
        .then((res) => res.json())
        .then((data) => {
          setTimeout(() => {
            setWeatherData(data.daily);
            setIsLoading(false);
          }, 1500);
        })
        .catch((err) => {
          console.error("Error fetching weather data:", err);
          setTimeout(() => setIsLoading(false), 1000);
        });
    }
  }, [location]);

  const handleLogout = () => {
    removeCookie("auth", { path: "/" });
    navigate("/login");
  };

  if (isLoading || !weatherData) {
    return (
      <div className="dashboard-container">
        <Loader />
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <header className="dashboard-header">
          <h1>Weather Forecast</h1>
          <button onClick={handleLogout} className="logout-btn">
            Log out
          </button>
        </header>

        <h3 className="location-name">{place}</h3>

        <div className="weather-list">
          {weatherData.time.slice(0, 5).map((day, i) => (
            <WeatherCard
              key={day}
              date={day}
              minTemp={weatherData.temperature_2m_min[i]}
              maxTemp={weatherData.temperature_2m_max[i]}
              weatherCode={weatherData.weather_code[i]}
              rainProb={weatherData.precipitation_probability_max[i]}
              windSpeed={weatherData.wind_speed_10m_max[i]}
              precipitationSum={weatherData.precipitation_sum[i]}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
