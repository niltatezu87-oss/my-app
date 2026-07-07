import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { moviesDatabase, theatersDatabase } from '../data/moviesData';
import { Movie, Review } from '../types/movie';
import './MovieDetailsPage.css';

export default function MovieDetailsPage() {
  const { movieId } = useParams<{ movieId: string }>();
  const navigate = useNavigate();
  const movie = moviesDatabase.find(m => m.id === movieId) as Movie | undefined;
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isAdded, setIsAdded] = useState(false);

  if (!movie) {
    return (
      <div className="not-found">
        <h2>映画が見つかりません</h2>
        <Link to="/">ホームに戻る</Link>
      </div>
    );
  }

  const handleAddToWishlist = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    alert('レビューを投稿しました！');
    setNewReview({ rating: 5, comment: '' });
  };

  const handleBookTicket = () => {
    navigate(`/booking/${movie.id}`);
  };

  return (
    <div className="movie-details">
      {/* ヘッダー背景 */}
      <div className="backdrop" style={{ backgroundImage: `url(${movie.backdropImage})` }}>
        <div className="backdrop-overlay"></div>
      </div>

      <div className="details-container">
        {/* 映画情報ヘッダー */}
        <section className="movie-header">
          <div className="poster-section">
            <img src={movie.posterImage} alt={movie.title} className="poster-image" />
            <button className="wishlist-btn" onClick={handleAddToWishlist}>
              {isAdded ? '❤️ ウィッシュリストに追加済み' : '🤍 ウィッシュリストに追加'}
            </button>
          </div>

          <div className="header-info">
            <h1>{movie.title}</h1>
            {movie.originalTitle && (
              <p className="original-title">{movie.originalTitle}</p>
            )}

            <div className="rating-section">
              <div className="rating-big">
                <span className="star">★</span>
                <span className="score">{movie.rating.toFixed(1)}</span>
              </div>
              <p className="rating-count">({movie.ratingCount}件の評価)</p>
            </div>

            <div className="movie-meta">
              <div className="meta-item">
                <label>ジャンル</label>
                <p>{movie.genre.join(', ')}</p>
              </div>
              <div className="meta-item">
                <label>公開日</label>
                <p>{new Date(movie.releaseDate).toLocaleDateString('ja-JP')}</p>
              </div>
              <div className="meta-item">
                <label>上映時間</label>
                <p>{movie.runtime}分</p>
              </div>
              <div className="meta-item">
                <label>監督</label>
                <p>{movie.director}</p>
              </div>
            </div>

            <button className="book-button" onClick={handleBookTicket}>
              チケットを予約する
            </button>
          </div>
        </section>

        {/* あらすじ */}
        <section className="plot-section">
          <h2>あらすじ</h2>
          <p>{movie.description}</p>
        </section>

        {/* キャスト */}
        <section className="cast-section">
          <h2>キャスト</h2>
          <div className="cast-list">
            {movie.cast.map(actor => (
              <div key={actor.id} className="cast-member">
                {actor.image && <img src={actor.image} alt={actor.name} />}
                <div className="cast-info">
                  <p className="actor-name">{actor.name}</p>
                  <p className="actor-role">{actor.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 上映映画館と時間 */}
        <section className="theaters-section">
          <h2>上映映画館・時間</h2>
          <div className="theaters-list">
            {movie.schedules.length > 0 ? (
              movie.schedules.map(schedule => {
                const theater = theatersDatabase.find(t => t.id === schedule.theaterId);
                return (
                  <div key={schedule.id} className="theater-card">
                    <h3>{theater?.name}</h3>
                    <p className="theater-location">{theater?.location}</p>
                    <div className="schedule-times">
                      <p><strong>上映日時:</strong> {new Date(schedule.date).toLocaleDateString('ja-JP')}</p>
                      <div className="times">
                        {schedule.times.map(time => (
                          <button key={time} className="time-btn">
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="seats">
                      空席: {schedule.availableSeats}/{schedule.totalSeats}
                    </p>
                    <p className="price">¥{schedule.price.toLocaleString()}</p>
                  </div>
                );
              })
            ) : (
              <p>現在の上映予定はありません</p>
            )}
          </div>
        </section>

        {/* レビューセクション */}
        <section className="reviews-section">
          <h2>ユーザーレビュー</h2>

          {/* レビュー投稿フォーム */}
          <div className="review-form">
            <h3>レビューを投稿する</h3>
            <form onSubmit={handleSubmitReview}>
              <div className="form-group">
                <label>評価</label>
                <select
                  value={newReview.rating}
                  onChange={e => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
                >
                  {[1, 2, 3, 4, 5].map(n => (
                    <option key={n} value={n}>
                      {'★'.repeat(n)} {n}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>コメント</label>
                <textarea
                  value={newReview.comment}
                  onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="この映画についての感想を入力してください"
                  required
                />
              </div>
              <button type="submit" className="submit-btn">
                レビューを投稿
              </button>
            </form>
          </div>

          {/* レビュー一覧 */}
          <div className="reviews-list">
            {movie.reviews.length > 0 ? (
              movie.reviews.map(review => (
                <div key={review.id} className="review-item">
                  <div className="review-header">
                    <p className="reviewer-name">{review.userName}</p>
                    <span className="review-rating">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </span>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                  <div className="review-footer">
                    <small>{new Date(review.createdAt).toLocaleDateString('ja-JP')}</small>
                    <button className="helpful-btn">👍 参考になった ({review.helpful})</button>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-reviews">まだレビューはありません。最初のレビューを投稿してください！</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
