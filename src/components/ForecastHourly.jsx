import React from 'react';

const ForecastHourly = ({ hourly }) => {
  if (!hourly) return null;

  // Show next 12 hours
  const next12 = hourly.time.slice(0, 12).map((time, i) => ({
    time,
    temp: hourly.temperature_2m[i],
    code: hourly.weathercode[i],
  }));

  return (
    <div className="forecast-hourly">
      <h3>Next 12 Hours</h3>
      <div className="hourly-list">
        {next12.map(({ time, temp, code }, idx) => (
          <div key={idx} className="hour-block">
            <p>{new Date(time).getHours()}:00</p>
            <p>{Math.round(temp)}°C</p>
            <p>Code: {code}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastHourly;
