import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { moviesDatabase } from '../data/moviesData';
import { Movie } from '../types/movie';
import './HomePage.css';

export default function HomePage() {
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>(moviesDatabase);
  const [selectedGenre, setSelectedGenre] = useState<string>('すべて');

  // ジャンル一覧を取得
  const genres = ['すべて', ...Array.from(new Set(moviesDatabase.flatMap(m => m.genre)))];

  // ジャンルでフィルター
  const handleGenreFilter = (genre: string) => {
    setSelectedGenre(genre);
    if (genre === 'すべて') {
      setFilteredMovies(moviesDatabase);
    } else {
      setFilteredMovies(moviesDatabase.filter(m => m.genre.includes(genre)));
    }
  };

  return (
    <div className="homepage">
      {/* ヒーローセクション */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="curtain-left"></div>
          <div className="hero-text">
            <h1>🎬 ようこそ、映画館へ</h1>
            <p>最新の映画をここで見つけましょう</p>
            <Link to="/search" className="cta-button">
              映画を検索する
            </Link>
          </div>
          <div className="curtain-right"></div>
        </div>
      </section>

      {/* ジャンルフィルター */}
      <section className="genre-filter">
        <div className="filter-container">
          <h3>ジャンルから探す</h3>
          <div className="genre-buttons">
            {genres.map(genre => (
              <button
                key={genre}
                className={`genre-btn ${selectedGenre === genre ? 'active' : ''}`}
                onClick={() => handleGenreFilter(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 映画グリッド */}
      <section className="movies-grid">
        <div className="grid-container">
          <h2 className="section-title">
            {selectedGenre === 'すべて' ? '上映中の映画' : `${selectedGenre}の映画`}
          </h2>
          <div className="movies-list">
            {filteredMovies.map(movie => (
              <Link
                key={movie.id}
                to={`/movie/${movie.id}`}
                className="movie-card"
              >
                <div className="movie-poster">
                  <img src={movie.posterImage} alt={movie.title} />
                  <div className="movie-overlay">
                    <div className="rating-badge">★ {movie.rating.toFixed(1)}</div>
                    <button className="view-details">詳細を見る</button>
                  </div>
                </div>
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p className="genres">{movie.genre.join(', ')}</p>
                  <p className="rating">評価: {movie.rating}/10 ({movie.ratingCount}件)</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
