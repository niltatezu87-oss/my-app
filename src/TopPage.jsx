import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TopPage.css';

export default function TopPage({ userName, onLogout }) {
  const navigate = useNavigate();

  const [activeSlide, setActiveSlide] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [buyStep, setBuyStep] = useState('movie');

  const heroSlides = [
    {
      tag: '割引情報',
      headline: 'シニア割引 60歳以上',
      price: '1,200円',
      meta: '要身分証明書',
      description: '60歳以上の方はいつでも1,200円で映画をご鑑賞いただけます。入場時に年齢を確認できる証明書をご提示ください。',
      badge: 'シニア割引',
      image: 'https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=900&q=80',
      id: 'promo-1',
    },
    {
      tag: '新席導入',
      headline: 'プレミアムシート誕生',
      price: '特別料金',
      meta: '極上の贅沢',
      description: '最高の座り心地を提供するプレミアムシートが新登場。日常を忘れる極上の映画体験をあなたに。',
      badge: 'プレミアム',
      image: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80',
      id: 'promo-2',
    },
  ];

  const activeSlideData = heroSlides[activeSlide % heroSlides.length];

  const nowShowing = [
    {
      id: '1',
      title: 'シン・サイバーシティ 2026',
      time: '19:00',
      genre: 'SF / アクション',
      badge: 'NOW',
      description: '混沌とする未来都市を舞台に描かれる、SFサイバーパンクアクションの最高峰。',
      image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=500&q=80',
    },
    {
      id: '2',
      title: '小さな街のショコラティエ',
      time: '21:00',
      genre: 'ドラマ / ロマンス',
      badge: 'SOON',
      description: 'パリの片隅で開かれた小さなチョコレート店。彼女の作る甘く切ない味が、孤独な人々の心を解きほぐしていく。',
      image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=500&q=80',
    },
    {
      id: '3',
      title: 'ミッドナイト・チェイス',
      time: '23:30',
      genre: 'サスペンス / スリラー',
      badge: 'LATE',
      description: '深夜の街を舞台に繰り広げられる、息もつかせぬ24時間の逃走劇。',
      image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80',
    },
  ];

  const notices = [
    '上映前のアナウンスはスマートフォンの通知でも受け取れます。',
    'シアター内での録音・録画行為は固くお断りいたします。',
    '購入したチケットは、マイページからいつでも確認・共有が可能です。',
  ];

  const prevSlide = () => setActiveSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setActiveSlide((s) => (s + 1) % heroSlides.length);

  const handleStartBuying = (movie) => {
    navigate(`/booking/${movie.id}`);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (review.trim()) {
      console.log('感想', { review, rating });
      alert('感想をいただきありがとうございました！');
      setReview('');
      setRating(5);
      setShowReviewModal(false);
    }
  };

  const handleSeatToggle = (seat) => {
    setSelectedSeats(prev => (prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]));
  };

  const handleCompletePurchase = () => {
    if (selectedSeats.length === 0) {
      alert('座席を選択してください。');
      return;
    }
    alert(`購入完了\n座席: ${selectedSeats.join(', ')}`);
    setShowBuyModal(false);
    setSelectedMovie(null);
    setSelectedSeats([]);
    setSelectedTime('');
    setBuyStep('movie');
  };

  return (
    <div className="cinema-page">
      <div className="page-wrap">
        <header className="topbar">
          <div className="brand-wrap"><span className="brand-logo">週末ロードショー</span></div>
          <nav className="nav-links" aria-label="主要メニュー">
            <a href="#">ホーム</a>
            <a href="#">上映作品</a>
            <a href="#">スケジュール</a>
            <a href="#">キャンペーン・ニュース</a>
            <a href="#">チケット購入</a>
          </nav>
          <div className="header-actions">
            {userName ? (
              <>
                <span className="user-greeting">{userName} さん</span>
                <button className="text-button" onClick={onLogout}>ログアウト</button>
              </>
            ) : (
              <>
                <button className="text-button">ログイン</button>
                <button className="text-button">新規登録</button>
              </>
            )}
          </div>
        </header>

        <section className="hero-panel">
          <div className="hero-card">
            <div className="hero-copy">
              <div className="hero-header">
                <span className="hero-tag">{activeSlideData.tag}</span>
                <span className="hero-badge">{activeSlideData.badge}</span>
              </div>
              <h1>{activeSlideData.headline}</h1>
              <div className="hero-price">{activeSlideData.price}</div>
              <p>{activeSlideData.description}</p>
              <div className="hero-meta">{activeSlideData.meta}</div>
              <div className="hero-actions" style={{marginTop:12}}>
                <button className="primary-btn" onClick={() => setShowTicketModal(true)}>チケット確認</button>
                <button className="secondary-btn" onClick={() => setShowReviewModal(true)} style={{marginLeft:8}}>感想を送る</button>
              </div>
            </div>

            <div className="hero-visual" style={{ backgroundImage: `url(${activeSlideData.image})` }}>
              <div className="visual-overlay" />
            </div>
          </div>

          <div className="hero-controls">
            <button className="control-arrow" onClick={prevSlide}>&lt;</button>
            <div className="control-dots" role="tablist" aria-label="スライド切替">
              {heroSlides.map((_, i) => (
                <button key={i} className={`control-dot ${i === activeSlide ? 'active' : ''}`} onClick={() => setActiveSlide(i)} aria-label={`スライド ${i+1}`} />
              ))}
            </div>
            <button className="control-arrow" onClick={nextSlide}>&gt;</button>
          </div>
        </section>

        <div className="quick-bar">
          <button className="quick-pill secondary">ログイン</button>
          <button className="quick-pill secondary">新規登録</button>
        </div>

        <section className="schedule-section">
          <div className="section-title-row">
            <h3>本日の上映スケジュール</h3>
            <span>{nowShowing.length}作品</span>
          </div>

          <div className="movie-list">
            {nowShowing.map(movie => (
              <article className="movie-card" key={movie.id}>
                <img src={movie.image} alt={movie.title} />
                <div className="movie-info">
                  <div className="movie-meta">
                    <span className="movie-badge">{movie.badge}</span>
                    <span className="movie-time">{movie.time}</span>
                  </div>
                  <h4>{movie.title}</h4>
                  <p className="movie-genre">{movie.genre}</p>
                  <p className="movie-desc">{movie.description}</p>
                  <button className="movie-buy-btn" onClick={() => handleStartBuying(movie)}>チケット購入</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="notice-section">
          <div className="notice-card">
            <h3>劇場からのお知らせ</h3>
            <ul>
              {notices.map(n => <li key={n}>{n}</li>)}
            </ul>
          </div>
        </section>
      </div>

      {showReviewModal && (
        <div className="modal-overlay" onClick={() => setShowReviewModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>感想を送る</h2>
              <button className="close-btn" onClick={() => setShowReviewModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmitReview}>
              <div className="form-group">
                <label>評価</label>
                <div style={{display:'flex',gap:8,marginTop:6}}>
                  {[1,2,3,4,5].map(st => (
                    <button key={st} type="button" className={`star ${rating >= st ? 'active' : ''}`} onClick={() => setRating(st)} style={{fontSize:18}}>{'★'}</button>
                  ))}
                </div>
              </div>
              <div style={{marginTop:12}}>
                <label>感想</label>
                <textarea value={review} onChange={e => setReview(e.target.value)} rows="6" style={{width:'100%',marginTop:8,padding:10,borderRadius:8,background:'#0a0a0a',border:'1px solid rgba(255,255,255,0.04)',color:'#fff'}} />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowReviewModal(false)}>キャンセル</button>
                <button type="submit" className="submit-btn">送信</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showTicketModal && (
        <div className="modal-overlay" onClick={() => setShowTicketModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>チケット確認</h2>
              <button className="close-btn" onClick={() => setShowTicketModal(false)}>×</button>
            </div>
            <div className="ticket-content">
              <div className="ticket-item">
                <div className="ticket-header">
                  <h3>シン・サイバーシティ 2026</h3>
                  <span className="ticket-badge">発券済み</span>
                </div>
                <div className="ticket-details">
                  <div className="detail-row"><span className="label">上映日時</span><span className="value">2026年7月5日 19:00</span></div>
                  <div className="detail-row"><span className="label">スクリーン</span><span className="value">スクリーン3</span></div>
                  <div className="detail-row"><span className="label">座席</span><span className="value">H列 12-13番</span></div>
                  <div className="detail-row"><span className="label">枚数</span><span className="value">2枚</span></div>
                  <div className="detail-row"><span className="label">金額</span><span className="value highlight">¥3,000</span></div>
                </div>
              </div>
            </div>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowTicketModal(false)}>閉じる</button>
              <button className="submit-btn">QRコード表示</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}