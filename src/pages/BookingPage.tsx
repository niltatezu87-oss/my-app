import React, { useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './BookingPage.css';

// moviesDatabase / theatersDatabase がプロジェクト内にあればそちらを使う想定。
// なければこのファイル内のフォールバックデータを使います。
/* Example shape for moviesDatabase:
  {
    id: '1',
    title: '映画タイトル',
    posterImage: 'https://...',
    genre: ['ドラマ', 'ロマンス'],
    schedules: [
      { id: 's1', theaterId: 't1', date: '2026-07-10T00:00:00Z', times: ['19:00','21:00'], price: 1500, availableSeats: 50 }
    ]
  }
*/
let importedMovies: any[] | undefined;
let importedTheaters: any[] | undefined;
try {
  // 動的 import ではなく通常 import を使っている環境ならコメントアウトしてください。
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const data = require('../data/moviesData');
  importedMovies = data.moviesDatabase;
  importedTheaters = data.theatersDatabase;
} catch (e) {
  // モジュールがない場合はフォールバックへ
  importedMovies = undefined;
  importedTheaters = undefined;
}

const fallbackTheaters = [
  { id: 't1', name: 'HALシネマ スクリーン1' },
  { id: 't2', name: 'HALシネマ スクリーン2' },
];

const fallbackMovies = [
  {
    id: '1',
    title: 'シン・サイバーシティ 2026',
    posterImage: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=80',
    genre: ['SF', 'アクション'],
    schedules: [
      { id: 's1', theaterId: 't1', date: '2026-07-10T19:00:00Z', times: ['19:00'], price: 1200, availableSeats: 80 },
      { id: 's2', theaterId: 't2', date: '2026-07-10T21:00:00Z', times: ['21:00'], price: 1500, availableSeats: 40 },
    ],
  },
  {
    id: '2',
    title: '小さな街のショコラティエ',
    posterImage: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80',
    genre: ['ドラマ', 'ロマンス'],
    schedules: [
      { id: 's3', theaterId: 't1', date: '2026-07-10T21:00:00Z', times: ['21:00'], price: 1500, availableSeats: 60 },
    ],
  },
];

export default function BookingPage(): JSX.Element {
  const { movieId } = useParams<{ movieId?: string }>();
  const navigate = useNavigate();

  const moviesDatabase = importedMovies ?? fallbackMovies;
  const theatersDatabase = importedTheaters ?? fallbackTheaters;

  const movie = moviesDatabase.find((m) => String(m.id) === String(movieId)) ?? moviesDatabase[0];

  const [selectedScheduleId, setSelectedScheduleId] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [step, setStep] = useState<'select' | 'seats' | 'confirm' | 'complete'>('select');

  // 選択されたスケジュール情報
  const schedule = movie?.schedules?.find((s: any) => s.id === selectedScheduleId) ?? null;

  // deterministic に予約済み席セットを作る（再レンダリングで変わらない）
  const bookedSeatSet = useMemo(() => {
    const set = new Set<string>();
    // 簡易ロジック：座席ID の文字コード合計とインデックスでダミーの booked 判定
    const rows = 10;
    const cols = 10;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const seatId = `${String.fromCharCode(65 + r)}${c + 1}`;
        const seed = (seatId.charCodeAt(0) * (c + 1) + r) % 11;
        if (seed === 0 || seed === 3) set.add(seatId); // 一定パターンで予約済みにする
      }
    }
    return set;
  }, []);

  const handleSeatToggle = (seat: string) => {
    setSelectedSeats((prev) => (prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]));
  };

  const handleBooking = () => {
    if (!schedule) {
      alert('上映を選択してください。');
      return;
    }
    if (selectedSeats.length === 0) {
      alert('座席を選択してください。');
      return;
    }
    // 実装：ここで API 呼び出し（決済 / 発券）を行います
    // 簡易デモとしてダイアログ表示とトップへ遷移
    const total = selectedSeats.length * schedule.price;
    alert(`チケット予約が完了しました！\n映画: ${movie.title}\n上映: ${new Date(schedule.date).toLocaleString()}\n座席: ${selectedSeats.join(', ')}\n合計: ¥${total.toLocaleString()}`);
    navigate('/');
  };

  if (!movie) {
    return (
      <div className="booking-page">
        <div className="booking-container">
          <h2>映画が見つかりません</h2>
          <Link to="/">ホームに戻る</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <h1>チケット予約</h1>

        {/* ステップインジケーター */}
        <div className="step-indicator" aria-hidden>
          <div className={`step ${step === 'select' ? 'active' : step !== 'select' ? 'completed' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-name">上映を選択</span>
          </div>
          <div className="step-line" />
          <div className={`step ${step === 'seats' ? 'active' : step !== 'seats' && step !== 'select' ? 'completed' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-name">座席を選択</span>
          </div>
          <div className="step-line" />
          <div className={`step ${step === 'confirm' ? 'active' : step === 'complete' ? 'completed' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-name">確認・支払い</span>
          </div>
        </div>

        {/* ステップ1: 上映選択 */}
        {step === 'select' && (
          <div className="step-content">
            <div className="movie-preview">
              <img src={movie.posterImage ?? movie.poster ?? movie.posterImage} alt={movie.title} />
              <div className="preview-info">
                <h2>{movie.title}</h2>
                <p>{Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</p>
              </div>
            </div>

            <h3>上映を選択してください</h3>
            <div className="schedules-list">
              {movie.schedules?.map((s: any) => {
                const theater = theatersDatabase.find((t) => t.id === s.theaterId) ?? { name: '未設定劇場' };
                return (
                  <div
                    key={s.id}
                    className={`schedule-option ${selectedScheduleId === s.id ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedScheduleId(s.id);
                      // 次のステップへ自動で移動する場合は setStep('seats') を呼ぶ
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { setSelectedScheduleId(s.id); } }}
                  >
                    <div className="schedule-info">
                      <h4>{theater.name}</h4>
                      <p>{new Date(s.date).toLocaleDateString('ja-JP')}</p>
                      <div className="times">
                        {s.times?.map((time: string) => <span key={time} className="time-badge">{time}</span>)}
                      </div>
                    </div>
                    <div className="schedule-meta">
                      <p>¥{s.price?.toLocaleString()}</p>
                      <p className="seats-info">空席: {s.availableSeats ?? '---'}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="step-buttons">
              <Link to="/" className="btn btn-secondary">戻る</Link>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (!selectedScheduleId) {
                    alert('上映を選択してください。');
                    return;
                  }
                  setStep('seats');
                }}
                disabled={!selectedScheduleId}
              >
                次へ進む
              </button>
            </div>
          </div>
        )}

        {/* ステップ2: 座席選択 */}
        {step === 'seats' && selectedScheduleId && (
          <div className="step-content">
            <h3>座席を選択してください</h3>

            <div className="theater-view">
              <div className="screen">スクリーン</div>

              <div className="seats-grid" role="grid" aria-label="座席">
                {Array.from({ length: 10 }).map((_, row) =>
                  Array.from({ length: 10 }).map((_, col) => {
                    const seatId = `${String.fromCharCode(65 + row)}${col + 1}`;
                    const isBooked = bookedSeatSet.has(seatId);
                    const isSelected = selectedSeats.includes(seatId);
                    return (
                      <button
                        key={seatId}
                        className={`seat ${isBooked ? 'booked' : isSelected ? 'selected' : ''}`}
                        onClick={() => !isBooked && handleSeatToggle(seatId)}
                        disabled={isBooked}
                        title={seatId}
                        aria-pressed={isSelected}
                      >
                        {seatId}
                      </button>
                    );
                  })
                )}
              </div>

              <div className="seat-legend">
                <div className="legend-item">
                  <div className="seat-sample" />
                  <span>利用可能</span>
                </div>
                <div className="legend-item">
                  <div className="seat-sample selected" />
                  <span>選択中</span>
                </div>
                <div className="legend-item">
                  <div className="seat-sample booked" />
                  <span>予約済み</span>
                </div>
              </div>
            </div>

            <div className="selected-seats">
              <p>選択座席: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'なし'}</p>
              <p>合計: ¥{(selectedSeats.length * (schedule?.price ?? 0)).toLocaleString()}</p>
            </div>

            <div className="step-buttons">
              <button className="btn btn-secondary" onClick={() => setStep('select')}>戻る</button>
              <button className="btn btn-primary" onClick={() => setStep('confirm')} disabled={selectedSeats.length === 0}>確認へ進む</button>
            </div>
          </div>
        )}

        {/* ステップ3: 確認・支払い */}
        {step === 'confirm' && selectedScheduleId && schedule && (
          <div className="step-content">
            <h3>予約内容を確認</h3>

            <div className="confirmation-details">
              <div className="confirmation-item">
                <label>映画</label>
                <p>{movie.title}</p>
              </div>
              <div className="confirmation-item">
                <label>映画館</label>
                <p>{theatersDatabase.find((t) => t.id === schedule.theaterId)?.name ?? '未設定'}</p>
              </div>
              <div className="confirmation-item">
                <label>上映日時</label>
                <p>{new Date(schedule.date).toLocaleString()}</p>
              </div>
              <div className="confirmation-item">
                <label>座席</label>
                <p>{selectedSeats.join(', ')}</p>
              </div>
              <div className="confirmation-item total">
                <label>合計金額</label>
                <p>¥{(selectedSeats.length * schedule.price).toLocaleString()}</p>
              </div>
            </div>

            <div className="payment-method">
              <h4>支払い方法を選択</h4>
              <div className="payment-options">
                <label className="payment-option">
                  <input type="radio" name="payment" defaultChecked />
                  <span>クレジットカード</span>
                </label>
                <label className="payment-option">
                  <input type="radio" name="payment" />
                  <span>デビットカード</span>
                </label>
              </div>
            </div>

            <div className="step-buttons">
              <button className="btn btn-secondary" onClick={() => setStep('seats')}>戻る</button>
              <button className="btn btn-primary btn-large" onClick={handleBooking}>予約を確定する</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}