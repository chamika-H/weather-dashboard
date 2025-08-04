import React, { useState } from 'react';
import axios from 'axios';

const cities = {
  moratuwa: { lat: 6.7813, lon: 79.8802 },
  colombo: { lat: 6.9271, lon: 79.8612 },
  london: { lat: 51.5074, lon: -0.1278 },
  newyork: { lat: 40.7128, lon: -74.006 },
  tokyo: { lat: 35.6762, lon: 139.6503 },
};

const SearchBar = ({ setWeatherData }) => {
  const [city, setCity] = useState('');

  const fetchWeather = async () => {
    const key = city.toLowerCase();

    if (!cities[key]) {
      alert('City not supported yet. Try moratuwa, colombo, london, newyork, or tokyo.');
      return;
    }

    const { lat, lon } = cities[key];
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weathercode&current_weather=true`;

    try {
      const res = await axios.get(url);
      setWeatherData(res.data);
    } catch (error) {
      console.error(error);
      alert('Failed to fetch weather data.');
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Enter city (moratuwa, colombo, london...)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Search</button>
    </div>
  );
};

export default SearchBar;
