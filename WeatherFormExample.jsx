
import React, { useState } from "react";
import "../styles/WeatherFormExample.css"; 

export default function WeatherFormExample() {
  const [weather, setWeather] = useState({
    city: "",
    temperature: "",
    condition: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setWeather((prev) => ({ ...prev, [name]: value }));
  };

  const resetWeather = () => {
    setWeather({
      city: "",
      temperature: "",
      condition: "",
    });
  };

  return (
    <div className="container">
      <h2 className="title">Modifier la météo</h2>
      <form className="form">
        <input
          type="text"
          name="city"
          value={weather.city}
          onChange={handleChange}
          placeholder="Nom de la ville"
          className="input"
        />

        <input
          type="number"
          name="temperature"
          value={weather.temperature}
          onChange={handleChange}
          placeholder="Température"
          className="input"
        />

        <select
          name="condition"
          value={weather.condition}
          onChange={handleChange}
          className="select"
        >
          <option value="Ensoleillé">Ensoleillé</option>
          <option value="Pluvieux">Pluvieux</option>
          <option value="Nuageux">Nuageux</option>
          <option value="Orageux">Orageux</option>
        </select>

        <button
          type="button"
          onClick={resetWeather}
          className="resetBtn"
        >
          Réinitialiser
        </button>
      </form>
      <div className="card">
  <h3>Ville : {weather.city}</h3>
  <p>Température : {weather.temperature}°C</p>
  <p>Condition : {weather.condition}</p>
</div>
    </div>
  );
}