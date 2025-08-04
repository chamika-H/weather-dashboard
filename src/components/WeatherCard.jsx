import React from 'react';

// Simple mapping of weather codes to description & emojis (basic)
const weatherDescriptions = {
  0: 'Clear sky ☀️',
  1: 'Mainly clear 🌤️',
  2: 'Partly cloudy ⛅',
  3: 'Overcast ☁️',
  45: 'Fog 🌫️',
  48: 'Depositing rime fog ❄️',
  51: 'Light drizzle 🌦️',
  53: 'Moderate drizzle 🌧️',
  55: 'Dense drizzle 🌧️',
  61: 'Slight rain 🌧️',
  63: 'Moderate rain 🌧️',
  65: 'Heavy rain 🌧️',
  71: 'Slight snow ❄️',
  73: 'Moderate snow ❄️',
  75: 'Heavy snow ❄️',
  80: 'Slight rain showers 🌦️',
  81: 'Moderate rain showers 🌧️',
  82: 'Violent rain showers 🌧️',
  95: 'Thunderstorm ⛈️',
  99: 'Thunderstorm with hail ⛈️',
};

const WeatherCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="weather-card">
      <h2>Current Weather</h2>
      <p>
        {weatherDescriptions[data.weathercode] || 'Unknown weather'}<br />
        Temperature: {Math.round(data.temperature)}°C<br />
        Windspeed: {data.windspeed} km/h
      </p>
      <p>Last updated: {new Date(data.time).toLocaleTimeString()}</p>
    </div>
  );
};

export default WeatherCard;
