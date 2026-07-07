import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { moviesDatabase } from '../data/moviesData';
import { Movie } from '../types/movie';
import './SearchPage.css';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortBy, setSortBy] = useState<'rating' | 'date'>('rating');

  // ジャンル一覧
  const genres = Array.from(new Set(moviesDatabase.flatMap(m => m.genre)));

  // 検索・フィルター処理
  const filteredMovies = useMemo(() => {
    let results = moviesDatabase;

    // タイトル検索
    if (searchQuery.trim()) {
      results = results.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // ジャンル絞り込み
    if (selectedGenres.length > 0) {
      results = results.filter(m =>
        selectedGenres.some(g => m.genre.includes(g))
      );
    }

    // 評価絞り込み
    if (ratingFilter > 0) {
      results = results.filter(m => m.rating >= ratingFilter);
    }

    // ソート
    if (sortBy === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'date') {
      results.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
    }

    return results;
  }, [searchQuery, selectedGenres, ratingFilter, sortBy]);

  const handleGenreToggle = (genre: string) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  return (
    <div className="search-page">
      <div className="search-container">
        <h1>映画を検索</h1>

        {/* 検索ボックス */}
        <div className="search-box">
          <input
            type="text"
            placeholder="映画のタイトルやキーワードで検索..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-wrapper">
          {/* フィルターパネル */}
          <aside className="filters-panel">
            <h3>フィルター</h3>

            {/* ジャンルフィルター */}
            <div className="filter-group">
              <label className="filter-title">ジャンル</label>
              <div className="genre-checkboxes">
                {genres.map(genre => (
                  <label key={genre} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedGenres.includes(genre)}
                      onChange={() => handleGenreToggle(genre)}
                    />
                    <span>{genre}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 評価フィルター */}
            <div className="filter-group">
              <label className="filter-title">最低評価</label>
              <select
                value={ratingFilter}
                onChange={e => setRatingFilter(parseFloat(e.target.value))}
                className="rating-select"
              >
                <option value={0}>すべて</option>
                <option value={6}>6.0 以上</option>
                <option value={7}>7.0 以上</option>
                <option value={8}>8.0 以上</option>
                <option value={9}>9.0 以上</option>
              </select>
            </div>

            {/* ソート */}
            <div className="filter-group">
              <label className="filter-title">ソート</label>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as 'rating' | 'date')}
                className="sort-select"
              >
                <option value="rating">評価が高い順</option>
                <option value="date">新着順</option>
              </select>
            </div>
          </aside>

          {/* 検索結果 */}
          <div className="search-results">
            <div className="results-header">
              <h2>{filteredMovies.length}件の映画が見つかりました</h2>
              {selectedGenres.length > 0 && (
                <div className="active-filters">
                  {selectedGenres.map(genre => (
                    <span key={genre} className="filter-tag">
                      {genre}
                      <button onClick={() => handleGenreToggle(genre)}>×</button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {filteredMovies.length > 0 ? (
              <div className="results-grid">
                {filteredMovies.map(movie => (
                  <Link
                    key={movie.id}
                    to={`/movie/${movie.id}`}
                    className="result-card"
                  >
                    <div className="result-poster">
                      <img src={movie.posterImage} alt={movie.title} />
                      <div className="result-overlay">
                        <div className="rating-badge">★ {movie.rating.toFixed(1)}</div>
                      </div>
                    </div>
                    <div className="result-info">
                      <h3>{movie.title}</h3>
                      <p className="result-genres">{movie.genre.join(', ')}</p>
                      <p className="result-description">{movie.description.substring(0, 80)}...</p>
                      <p className="result-rating">
                        評価: {movie.rating}/10 ({movie.ratingCount})
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <p>条件に合う映画が見つかりませんでした</p>
                <Link to="/" className="back-link">ホームに戻る</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
