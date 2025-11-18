// 국내 가요 샘플 데이터
const musicDatabase = [
  // 맑은 날 추천 (밝고 경쾌한 곡)
  { id: 1, title: 'Dynamite', artist: '방탄소년단', genre: '댄스', mood: 'happy', weather: 'Clear', image: 'https://via.placeholder.com/300x300?text=Dynamite', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Celebrity', artist: '아이유', genre: '팝', mood: 'happy', weather: 'Clear', image: 'https://via.placeholder.com/300x300?text=Celebrity', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Next Level', artist: 'aespa', genre: '댄스', mood: 'energetic', weather: 'Clear', image: 'https://via.placeholder.com/300x300?text=Next+Level', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, title: '롤린 (Rollin\')', artist: '브레이브걸스', genre: '댄스', mood: 'happy', weather: 'Clear', image: 'https://via.placeholder.com/300x300?text=Rollin', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, title: '아이돌', artist: 'NewJeans', genre: '팝', mood: 'happy', weather: 'Clear', image: 'https://via.placeholder.com/300x300?text=NewJeans', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  
  // 구름 많은 날 추천 (중간 템포)
  { id: 6, title: 'Love poem', artist: '아이유', genre: '발라드', mood: 'calm', weather: 'Clouds', image: 'https://via.placeholder.com/300x300?text=Love+poem', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
  { id: 7, title: '에잇', artist: '아이유', genre: '인디', mood: 'calm', weather: 'Clouds', image: 'https://via.placeholder.com/300x300?text=Eight', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
  { id: 8, title: '나의 사춘기에게', artist: '볼빨간사춘기', genre: '인디', mood: 'calm', weather: 'Clouds', image: 'https://via.placeholder.com/300x300?text=My+Youth', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 9, title: '좋은 날', artist: '아이유', genre: '발라드', mood: 'calm', weather: 'Clouds', image: 'https://via.placeholder.com/300x300?text=Good+Day', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' },
  { id: 10, title: '밤편지', artist: '아이유', genre: '발라드', mood: 'calm', weather: 'Clouds', image: 'https://via.placeholder.com/300x300?text=Night+Letter', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3' },
  
  // 비 오는 날 추천 (감성적인 발라드)
  { id: 11, title: '비', artist: '폴킴', genre: '발라드', mood: 'sad', weather: 'Rain', image: 'https://via.placeholder.com/300x300?text=Rain', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3' },
  { id: 12, title: '비오는 날 듣기 좋은 노래', artist: '에픽하이', genre: '힙합', mood: 'sad', weather: 'Rain', image: 'https://via.placeholder.com/300x300?text=Epik+High', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3' },
  { id: 13, title: '우리 헤어진 진짜 이유', artist: '멜로망스', genre: '발라드', mood: 'sad', weather: 'Rain', image: 'https://via.placeholder.com/300x300?text=MeloMance', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3' },
  { id: 14, title: '사랑이 식었다고 말해도 돼', artist: '아이유', genre: '발라드', mood: 'sad', weather: 'Rain', image: 'https://via.placeholder.com/300x300?text=IU+Ballad', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3' },
  { id: 15, title: '비가 오는 날엔', artist: '윤하', genre: '발라드', mood: 'sad', weather: 'Rain', image: 'https://via.placeholder.com/300x300?text=Younha', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3' },
  
  // 이슬비 추천
  { id: 16, title: '이슬비', artist: '윤하', genre: '발라드', mood: 'melancholic', weather: 'Drizzle', image: 'https://via.placeholder.com/300x300?text=Drizzle', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3' },
  { id: 17, title: '가을 안부', artist: '먼데이 키즈', genre: '인디', mood: 'melancholic', weather: 'Drizzle', image: 'https://via.placeholder.com/300x300?text=Monday+Kiz', previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3' },
]

/**
 * 날씨에 맞는 음악을 추천합니다
 */
export const getRecommendedMusic = (weather) => {
  if (!weather) {
    return musicDatabase.slice(0, 6)
  }

  const weatherMain = weather.main || 'Clear'
  
  // 날씨에 맞는 음악 필터링
  let recommended = musicDatabase.filter(music => music.weather === weatherMain)
  
  // 해당 날씨에 맞는 음악이 부족한 경우, 유사한 날씨의 음악 추가
  if (recommended.length < 6) {
    const similarWeather = getSimilarWeather(weatherMain)
    const additional = musicDatabase.filter(music => 
      similarWeather.includes(music.weather) && !recommended.find(r => r.id === music.id)
    )
    recommended = [...recommended, ...additional]
  }
  
  // 랜덤하게 섞고 최대 8개 반환
  const shuffled = recommended.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 8)
}

/**
 * 유사한 날씨 타입을 반환합니다
 */
const getSimilarWeather = (weatherMain) => {
  const similarMap = {
    'Clear': ['Clear'],
    'Clouds': ['Clouds', 'Clear'],
    'Rain': ['Rain', 'Drizzle'],
    'Drizzle': ['Drizzle', 'Rain'],
    'Thunderstorm': ['Rain', 'Drizzle'],
    'Snow': ['Clouds'],
    'Mist': ['Clouds', 'Drizzle'],
    'Fog': ['Clouds', 'Drizzle'],
  }
  
  return similarMap[weatherMain] || ['Clear']
}

/**
 * 모든 음악 데이터를 반환합니다
 */
export const getAllMusic = () => {
  return musicDatabase
}

/**
 * ID로 음악을 찾습니다
 */
export const getMusicById = (id) => {
  return musicDatabase.find(music => music.id === id)
}

