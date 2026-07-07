import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <header className="main-header">
      <div className="curtain curtain-left"></div>
      <div className="header-content">
        {/* ロゴ */}
        <Link to="/" className="logo">
          🎬 CinemaHub
        </Link>

        {/* ナビゲーション */}
        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link">
            ホーム
          </Link>
          <Link to="/search" className="nav-link">
            映画検索
          </Link>
          <a href="#theaters" className="nav-link">
            映画館情報
          </a>
          {isLoggedIn && (
            <>
              <a href="#wishlist" className="nav-link">
                ウィッシュリスト
              </a>
              <a href="#mypage" className="nav-link">
                マイページ
              </a>
            </>
          )}
        </nav>

        {/* ユーザーエリア */}
        <div className="user-area">
          {isLoggedIn ? (
            <>
              <span className="user-name">ユーザー名</span>
              <button className="logout-btn" onClick={() => setIsLoggedIn(false)}>
                ログアウト
              </button>
            </>
          ) : (
            <button className="login-btn" onClick={() => setIsLoggedIn(true)}>
              ログイン
            </button>
          )}
        </div>

        {/* メニュートグル */}
        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="メニューを開く"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      <div className="curtain curtain-right"></div>
    </header>
  );
}
