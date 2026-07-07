import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../../styles/BookingPage.module.css';

let importedMovies: any[] | undefined;
let importedTheaters: any[] | undefined;
try {
  // data/moviesData のパスはプロジェクトルートの data ディレクトリを想定
  // pages/booking/[movieId].tsx から見て ../../data/moviesData
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const data = require('../../data/moviesData');
  importedMovies = data.moviesDatabase;
  importedTheaters = data.theatersDatabase;
} catch (e) {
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
  const router = useRouter();
  const rawMovieId = router.query.movieId;
  const movieId = Array.isArray(rawMovieId) ? rawMovieId[0] : rawMovieId;

  const moviesDatabase = importedMovies ?? fallbackMovies;
  const theatersDatabase = importedTheaters ?? fallbackTheaters;

  const movie = (movieId ? moviesDatabase.find((m) => String(m.id) === String(movieId)) : null) ?? moviesDatabase[0];

  const [selectedScheduleId, setSelectedScheduleId] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [step, setStep] = useState<'select' | 'seats' | 'confirm' | 'complete'>('select');

  const schedule = movie?.schedules?.find((s: any) => s.id === selectedScheduleId) ?? null;

  const bookedSeatSet = useMemo(() => {
    const set = new Set<string>();
    const rows = 10;
    const cols = 10;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const seatId = `${String.fromCharCode(65 + r)}${c + 1}`;
        const seed = (seatId.charCodeAt(0) * (c + 1) + r) % 11;
        if (seed === 0 || seed === 3) set.add(seatId);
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
    const total = selectedSeats.length * schedule.price;
    alert(`チケット予約が完了しました！\n映画: ${movie.title}\n上映: ${new Date(schedule.date).toLocaleString()}\n座席: ${selectedSeats.join(', ')}\n合計: ¥${total.toLocaleString()}`);
    void router.push('/');
  };

  if (!movie) {
    return (
      <div className={styles['booking-page']}>
        <div className={styles['booking-container']}>
          <h2>映画が見つかりません</h2>
          <Link href="/">ホームに戻る</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>チケット予約</title>
      </Head>
      <div className={styles['booking-page']}>
        <div className={styles['booking-container']}>
          <h1>チケット予約</h1>

          <div className={styles['step-indicator']} aria-hidden>
            <div className={`${styles.step} ${step === 'select' ? styles.active : step !== 'select' ? styles.completed : ''}`}>
              <span className={styles['step-number']}>1</span>
              <span className={styles['step-name']}>上映を選択</span>
            </div>
            <div className={styles['step-line']} />
            <div className={`${styles.step} ${step === 'seats' ? styles.active : step !== 'seats' && step !== 'select' ? styles.completed : ''}`}>
              <span className={styles['step-number']}>2</span>
              <span className={styles['step-name']}>座席を選択</span>
            </div>
            <div className={styles['step-line']} />
            <div className={`${styles.step} ${step === 'confirm' ? styles.active : step === 'complete' ? styles.completed : ''}`}>
              <span className={styles['step-number']}>3</span>
              <span className={styles['step-name']}>確認・支払い</span>
            </div>
          </div>

          {step === 'select' && (
            <div className={styles['step-content']}>
              <div className={styles['movie-preview']}>
                <img src={movie.posterImage ?? movie.poster} alt={movie.title} />
                <div className={styles['preview-info']}>
                  <h2>{movie.title}</h2>
                  <p>{Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</p>
                </div>
              </div>

              <h3>上映を選択してください</h3>
              <div className={styles['schedules-list']}>
                {movie.schedules?.map((s: any) => {
                  const theater = theatersDatabase.find((t) => t.id === s.theaterId) ?? { name: '未設定劇場' };
                  return (
                    <div
                      key={s.id}
                      className={`${styles['schedule-option']} ${selectedScheduleId === s.id ? styles.selected : ''}`}
                      onClick={() => {
                        setSelectedScheduleId(s.id);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { setSelectedScheduleId(s.id); } }}
                    >
                      <div className={styles['schedule-info']}>
                        <h4>{theater.name}</h4>
                        <p>{new Date(s.date).toLocaleDateString('ja-JP')}</p>
                        <div className={styles.times}>
                          {s.times?.map((time: string) => <span key={time} className={styles['time-badge']}>{time}</span>)}
                        </div>
                      </div>
                      <div className={styles['schedule-meta']}>
                        <p>¥{s.price?.toLocaleString()}</p>
                        <p className={styles['seats-info']}>空席: {s.availableSeats ?? '---'}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={styles['step-buttons']}>
                <Link href="/" className={styles['btn-secondary']}>戻る</Link>
                <button
                  className={`${styles.btn} ${styles['btn-primary']}`}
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

          {step === 'seats' && selectedScheduleId && (
            <div className={styles['step-content']}>
              <h3>座席を選択してください</h3>

              <div className={styles['theater-view']}>
                <div className={styles.screen}>スクリーン</div>

                <div className={styles['seats-grid']} role="grid" aria-label="座席">
                  {Array.from({ length: 10 }).map((_, row) =>
                    Array.from({ length: 10 }).map((_, col) => {
                      const seatId = `${String.fromCharCode(65 + row)}${col + 1}`;
                      const isBooked = bookedSeatSet.has(seatId);
                      const isSelected = selectedSeats.includes(seatId);
                      return (
                        <button
                          key={seatId}
                          className={`${styles.seat} ${isBooked ? styles.booked : isSelected ? styles.selected : ''}`}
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

                <div className={styles['seat-legend']}>
                  <div className={styles['legend-item']}>
                    <div className={styles['seat-sample']} />
                    <span>利用可能</span>
                  </div>
                  <div className={styles['legend-item']}>
                    <div className={`${styles['seat-sample']} ${styles.selected}`} />
                    <span>選択中</span>
                  </div>
                  <div className={styles['legend-item']}>
                    <div className={`${styles['seat-sample']} ${styles.booked}`} />
                    <span>予約済み</span>
                  </div>
                </div>
              </div>

              <div className={styles['selected-seats']}>
                <p>選択座席: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'なし'}</p>
                <p>合計: ¥{(selectedSeats.length * (schedule?.price ?? 0)).toLocaleString()}</p>
              </div>

              <div className={styles['step-buttons']}>
                <button className={styles['btn-secondary']} onClick={() => setStep('select')}>戻る</button>
                <button className={`${styles.btn} ${styles['btn-primary']}`} onClick={() => setStep('confirm')} disabled={selectedSeats.length === 0}>確認へ進む</button>
              </div>
            </div>
          )}

          {step === 'confirm' && selectedScheduleId && schedule && (
            <div className={styles['step-content']}>
              <h3>予約内容を確認</h3>

              <div className={styles['confirmation-details']}>
                <div className={styles['confirmation-item']}>
                  <label>映画</label>
                  <p>{movie.title}</p>
                </div>
                <div className={styles['confirmation-item']}>
                  <label>映画館</label>
                  <p>{theatersDatabase.find((t) => t.id === schedule.theaterId)?.name ?? '未設定'}</p>
                </div>
                <div className={styles['confirmation-item']}>
                  <label>上映日時</label>
                  <p>{new Date(schedule.date).toLocaleString()}</p>
                </div>
                <div className={styles['confirmation-item']}>
                  <label>座席</label>
                  <p>{selectedSeats.join(', ')}</p>
                </div>
                <div className={`${styles['confirmation-item']} ${styles.total}`}>
                  <label>合計金額</label>
                  <p>¥{(selectedSeats.length * schedule.price).toLocaleString()}</p>
                </div>
              </div>

              <div className={styles['payment-method']}>
                <h4>支払い方法を選択</h4>
                <div className={styles['payment-options']}>
                  <label className={styles['payment-option']}>
                    <input type="radio" name="payment" defaultChecked />
                    <span>クレジットカード</span>
                  </label>
                  <label className={styles['payment-option']}>
                    <input type="radio" name="payment" />
                    <span>デビットカード</span>
                  </label>
                </div>
              </div>

              <div className={styles['step-buttons']}>
                <button className={styles['btn-secondary']} onClick={() => setStep('seats')}>戻る</button>
                <button className={`${styles.btn} ${styles['btn-primary']} ${styles['btn-large']}`} onClick={handleBooking}>予約を確定する</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
