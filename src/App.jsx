import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import WeatherInfo from './components/WeatherInfo'
import MusicList from './components/MusicList'
import Footer from './components/Footer'
import { getWeatherData } from './services/weatherService'
import { getRecommendedMusic } from './services/musicService'
import './App.css'

function App() {
  const [weather, setWeather] = useState(null)
  const [musicList, setMusicList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadWeatherAndMusic()
  }, [])

  const loadWeatherAndMusic = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // 날씨 정보 가져오기
      const weatherData = await getWeatherData()
      setWeather(weatherData)
      
      // 날씨에 맞는 음악 추천
      const recommendedMusic = getRecommendedMusic(weatherData)
      setMusicList(recommendedMusic)
    } catch (err) {
      setError(err.message || '날씨 정보를 가져오는 중 오류가 발생했습니다.')
      console.error('Error loading weather:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = () => {
    loadWeatherAndMusic()
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>날씨 정보를 불러오는 중...</p>
          </div>
        ) : error ? (
          <div className="error-container">
            <p className="error-message">{error}</p>
            <button onClick={handleRefresh} className="refresh-button">
              다시 시도
            </button>
          </div>
        ) : (
          <>
            <WeatherInfo weather={weather} onRefresh={handleRefresh} />
            <MusicList musicList={musicList} weather={weather} />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App

