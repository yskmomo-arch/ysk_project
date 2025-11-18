import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">🎵 오늘의 음악 추천</h1>
        <p className="header-subtitle">날씨에 어울리는 국내 가요를 추천해드립니다</p>
      </div>
    </header>
  )
}

export default Header

