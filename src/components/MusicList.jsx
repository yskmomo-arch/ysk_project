import React, { useState } from 'react'
import MusicCard from './MusicCard'
import './MusicList.css'

const MusicList = ({ musicList, weather }) => {
  const [currentPlayingId, setCurrentPlayingId] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const displayedMusic = showAll ? musicList : musicList.slice(0, 6)

  const handlePlay = (musicId) => {
    // 다른 음악이 재생 중이면 정지
    if (currentPlayingId && currentPlayingId !== musicId) {
      setCurrentPlayingId(null)
    }
    setCurrentPlayingId(musicId)
  }

  const handleStop = () => {
    setCurrentPlayingId(null)
  }

  if (!musicList || musicList.length === 0) {
    return (
      <section className="music-list">
        <div className="no-music">
          <p>추천할 음악이 없습니다.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="music-list">
      <div className="music-list-header">
        <h2 className="music-list-title">
          {weather && `${weather.description} 날씨에 어울리는 음악`}
          {!weather && '추천 음악'}
        </h2>
        <p className="music-list-subtitle">
          {musicList.length}개의 곡이 추천되었습니다
        </p>
      </div>
      <div className="music-grid">
        {displayedMusic.map((music) => (
          <MusicCard
            key={music.id}
            music={music}
            isPlaying={currentPlayingId === music.id}
            onPlay={handlePlay}
            onStop={handleStop}
          />
        ))}
      </div>
      {musicList.length > 6 && (
        <div className="music-list-footer">
          <button 
            className="show-more-button"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? '접기' : `더 보기 (${musicList.length - 6}개 더)`}
          </button>
        </div>
      )}
    </section>
  )
}

export default MusicList

