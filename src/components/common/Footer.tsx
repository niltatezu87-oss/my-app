import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>CinemaHub について</h4>
          <p>最新の映画情報と簡単なチケット予約システムを提供しています。</p>
        </div>

        <div className="footer-section">
          <h4>クイックリンク</h4>
          <ul>
            <li><a href="#about">このサイトについて</a></li>
            <li><a href="#contact">お問い合わせ</a></li>
            <li><a href="#terms">利用規約</a></li>
            <li><a href="#privacy">プライバシーポリシー</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>映画館情報</h4>
          <ul>
            <li><a href="#theaters">全国の映画館</a></li>
            <li><a href="#faq">よくある質問</a></li>
            <li><a href="#guide">ご利用ガイド</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>フォロー</h4>
          <div className="social-links">
            <a href="#twitter" className="social-btn">Twitter</a>
            <a href="#facebook" className="social-btn">Facebook</a>
            <a href="#instagram" className="social-btn">Instagram</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 CinemaHub. All rights reserved.</p>
      </div>
    </footer>
  );
}
