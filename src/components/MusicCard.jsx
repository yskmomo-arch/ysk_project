import React, { useState, useRef } from 'react'
import ReactAudioPlayer from 'react-audio-player'
import './MusicCard.css'

const MusicCard = ({ music, isPlaying, onPlay, onStop }) => {
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false)
  const audioRef = useRef(null)

  const handlePlayClick = () => {
    if (isPreviewPlaying) {
      onStop()
      setIsPreviewPlaying(false)
      if (audioRef.current) {
        audioRef.current.audioEl.current.pause()
      }
    } else {
      onPlay(music.id)
      setIsPreviewPlaying(true)
      // 30초 후 자동 정지
      setTimeout(() => {
        setIsPreviewPlaying(false)
        onStop()
        if (audioRef.current) {
          audioRef.current.audioEl.current.pause()
        }
      }, 30000)
    }
  }

  const handleEnded = () => {
    setIsPreviewPlaying(false)
    onStop()
  }

  return (
    <div className={`music-card ${isPreviewPlaying ? 'playing' : ''}`}>
      <div className="music-image-container">
        <img 
          src={music.image} 
          alt={music.title}
          className="music-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'
          }}
        />
        <div className="music-overlay">
          <button 
            className={`play-button ${isPreviewPlaying ? 'playing' : ''}`}
            onClick={handlePlayClick}
            aria-label={isPreviewPlaying ? '정지' : '재생'}
          >
            {isPreviewPlaying ? '⏸️' : '▶️'}
          </button>
        </div>
      </div>
      <div className="music-info">
        <h3 className="music-title">{music.title}</h3>
        <p className="music-artist">{music.artist}</p>
        <div className="music-meta">
          <span className="music-genre">{music.genre}</span>
          <span className="music-mood">{getMoodEmoji(music.mood)}</span>
        </div>
      </div>
      {isPreviewPlaying && (
        <ReactAudioPlayer
          ref={audioRef}
          src={music.previewUrl}
          autoPlay
          onEnded={handleEnded}
          volume={0.7}
        />
      )}
    </div>
  )
}

const getMoodEmoji = (mood) => {
  const moodMap = {
    'happy': '😊',
    'energetic': '⚡',
    'calm': '😌',
    'sad': '😢',
    'melancholic': '💙',
  }
  return moodMap[mood] || '🎵'
}

export default MusicCard

