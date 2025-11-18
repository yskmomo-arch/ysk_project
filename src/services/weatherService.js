import axios from 'axios'

// OpenWeatherMap API 키 (실제 사용 시 환경 변수로 관리해야 합니다)
// 무료 API 키는 https://openweathermap.org/api 에서 발급받을 수 있습니다
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'your_api_key_here'
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

/**
 * 사용자의 현재 위치를 가져옵니다
 */
const getCurrentPosition = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation이 지원되지 않는 브라우저입니다.'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        })
      },
      (error) => {
        // 위치 정보를 가져올 수 없는 경우 서울을 기본값으로 사용
        console.warn('위치 정보를 가져올 수 없습니다. 기본 위치(서울)를 사용합니다.', error)
        resolve({
          lat: 37.5665,
          lon: 126.9780,
        })
      }
    )
  })
}

/**
 * 날씨 정보를 가져옵니다
 */
export const getWeatherData = async () => {
  try {
    const position = await getCurrentPosition()
    
    // API 키가 없는 경우 샘플 데이터 반환
    if (!API_KEY || API_KEY === 'your_api_key_here') {
      console.warn('OpenWeatherMap API 키가 설정되지 않았습니다. 샘플 데이터를 사용합니다.')
      return getSampleWeatherData()
    }

    const response = await axios.get(BASE_URL, {
      params: {
        lat: position.lat,
        lon: position.lon,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr',
      },
    })

    return {
      city: response.data.name,
      temperature: Math.round(response.data.main.temp),
      description: response.data.weather[0].description,
      main: response.data.weather[0].main,
      icon: response.data.weather[0].icon,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind?.speed || 0,
    }
  } catch (error) {
    console.error('날씨 API 오류:', error)
    // API 오류 시 샘플 데이터 반환
    return getSampleWeatherData()
  }
}

/**
 * 샘플 날씨 데이터 (API 키가 없을 때 사용)
 */
const getSampleWeatherData = () => {
  const sampleWeathers = [
    { main: 'Clear', description: '맑음', temperature: 23, icon: '01d' },
    { main: 'Clouds', description: '구름 많음', temperature: 18, icon: '02d' },
    { main: 'Rain', description: '비', temperature: 15, icon: '09d' },
    { main: 'Drizzle', description: '이슬비', temperature: 16, icon: '10d' },
  ]
  
  const randomWeather = sampleWeathers[Math.floor(Math.random() * sampleWeathers.length)]
  
  return {
    city: '서울',
    temperature: randomWeather.temperature,
    description: randomWeather.description,
    main: randomWeather.main,
    icon: randomWeather.icon,
    humidity: 65,
    windSpeed: 2.5,
  }
}

