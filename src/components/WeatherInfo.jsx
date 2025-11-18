import React from 'react'
import './WeatherInfo.css'

const WeatherInfo = ({ weather, onRefresh }) => {
  if (!weather) return null

  const getWeatherIcon = (icon) => {
    if (icon) {
      return `https://openweathermap.org/img/wn/${icon}@2x.png`
    }
    
    // 아이콘이 없는 경우 날씨 상태에 따라 이모지 사용
    const iconMap = {
      'Clear': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Drizzle': '🌦️',
      'Thunderstorm': '⛈️',
      'Snow': '❄️',
      'Mist': '🌫️',
      'Fog': '🌫️',
    }
    return iconMap[weather.main] || '🌤️'
  }

  return (
    <section className="weather-info">
      <div className="weather-card">
        <div className="weather-icon-container">
          {weather.icon ? (
            <img 
              src={getWeatherIcon(weather.icon)} 
              alt={weather.description}
              className="weather-icon"
            />
          ) : (
            <span className="weather-emoji">{getWeatherIcon()}</span>
          )}
        </div>
        <div className="weather-details">
          <h2 className="weather-location">{weather.city}</h2>
          <p className="weather-description">{weather.description}</p>
          <div className="weather-temp">
            <span className="temp-value">{weather.temperature}</span>
            <span className="temp-unit">°C</span>
          </div>
          <div className="weather-extra">
            <span>습도: {weather.humidity}%</span>
            <span>풍속: {weather.windSpeed} m/s</span>
          </div>
        </div>
        <button onClick={onRefresh} className="refresh-weather-button" title="날씨 새로고침">
          🔄
        </button>
      </div>
      <div className="weather-message">
        <p>오늘 날씨에 어울리는 음악을 추천해드릴게요! 🎶</p>
      </div>
    </section>
  )
}

export default WeatherInfo

