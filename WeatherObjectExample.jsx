import React, { useState } from "react";
import styles from "../styles/UseState.module.css";

export default function WeatherObjectExample() {
  const [weather, setWeather] = useState({
    city: "Tunis",
    temperature: 25,
    condition: "☀️ Ensoleillé",
  });

  // 🔥 Augmenter la température
  const updateTemperature = () => {
    setWeather((prevWeather) => ({
      ...prevWeather,
      temperature: prevWeather.temperature + 2,
    }));
  };

  // 🔁 Changer la ville
  const changeCity = () => {
    setWeather((prevWeather) => ({
      ...prevWeather,
      city: prevWeather.city === "Tunis" ? "Sousse" : "Tunis",
    }));
  };

  // 🌤️ Changer la condition météo
  const toggleCondition = () => {
    setWeather((prevWeather) => ({
      ...prevWeather,
      condition:
        prevWeather.condition === "☀️ Ensoleillé"
          ? "⛅ Nuageux"
          : "☀️ Ensoleillé",
    }));
  };

  // 🎨 Interface JSX
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Météo actuelle</h2>
      <p>🏙️ Ville : {weather.city}</p>
      <p>🌡️ Température : {weather.temperature}°C</p>
      <p>🌦️ Condition : {weather.condition}</p>

      <div style={{ marginTop: "20px" }}>
        <button className={styles.btnStyle} onClick={updateTemperature}>
          🔥 Augmenter la température
        </button>
        <button className={styles.btnStyle} onClick={changeCity}>
          🏙️ Changer la ville
        </button>
        <button className={styles.btnStyle} onClick={toggleCondition}>
          🌦️ Changer la condition
        </button>
      </div>
    </div>
  );
}
