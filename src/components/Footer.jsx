import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          © 2024 오늘의 음악 추천. 날씨에 어울리는 음악을 추천해드립니다.
        </p>
        <p className="footer-note">
          날씨 정보는 OpenWeatherMap API를 사용하며, 음악 미리듣기는 샘플 데이터입니다.
        </p>
      </div>
    </footer>
  )
}

export default Footer

