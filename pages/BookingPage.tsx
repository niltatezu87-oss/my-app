import React, { useState } from 'react';
import Head from 'next/head';

const BookingPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  // 仮のチケットID。実際は props や取得したデータに置き換えてください。
  const ticketId = 'TICKET-001';

  const handlePurchase = async () => {
    if (loading) return; // 二重送信防止
    setLoading(true);
    try {
      const res = await fetch('/api/purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticketId }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`購入に失敗しました (${res.status}) ${text}`);
      }
      const data = await res.json();
      // 成功時の挙動: 確認ページへ遷移
      window.location.href = `/purchase/confirm/${data.orderId}`;
    } catch (err: any) {
      console.error('購入エラー', err);
      alert(err.message || '購入に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>チケット購入</title>
      </Head>
      <main style={{ padding: 24 }}>
        <h1>チケット購入</h1>
        <p>チケットID: {ticketId}</p>
        <button
          type="button"
          onClick={handlePurchase}
          disabled={loading}
          aria-disabled={loading}
          style={{ padding: '8px 16px', fontSize: 16 }}
        >
          {loading ? '処理中...' : 'チケットを購入する'}
        </button>
      </main>
    </>
  );
};

export default BookingPage;
