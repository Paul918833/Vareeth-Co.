'use client';
import { useState } from 'react';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState(null);
  const [reviews, setReviews] = useState(null);
  const [tab, setTab] = useState('orders');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const [ordersRes, reviewsRes] = await Promise.all([
      fetch('/api/admin-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      }),
      fetch('/api/admin-reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      }),
    ]);

    if (ordersRes.ok && reviewsRes.ok) {
      const ordersData = await ordersRes.json();
      const reviewsData = await reviewsRes.json();
      setOrders(ordersData.orders);
      setReviews(reviewsData.reviews);
    } else {
      setError('Incorrect password');
    }
    setLoading(false);
  };

  const toggleApproval = async (id, currentlyApproved) => {
    await fetch('/api/admin-reviews', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, id, approved: !currentlyApproved }),
    });
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, approved: !currentlyApproved } : r))
    );
  };

  if (!orders) {
    return (
      <div style={{ maxWidth: 400, margin: '4rem auto', padding: '1rem' }}>
        <h1>Admin Login</h1>
        <form onSubmit={handleLogin}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ display: 'block', width: '100%', padding: '0.6rem', margin: '1rem 0', border: '1px solid #ddd', borderRadius: 4 }}
          />
          <button type="submit" disabled={loading} style={{ padding: '0.6rem 1.5rem', background: '#B33A1E', color: '#fff', border: 'none', borderRadius: 6 }}>
            {loading ? 'Checking...' : 'Login'}
          </button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1000, margin: '2rem auto', padding: '1rem' }}>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button onClick={() => setTab('orders')} style={{ padding: '0.5rem 1.2rem', background: tab === 'orders' ? '#B33A1E' : '#eee', color: tab === 'orders' ? '#fff' : '#333', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          Orders ({orders.length})
        </button>
        <button onClick={() => setTab('reviews')} style={{ padding: '0.5rem 1.2rem', background: tab === 'reviews' ? '#B33A1E' : '#eee', color: tab === 'reviews' ? '#fff' : '#333', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
          Reviews ({reviews.length})
        </button>
      </div>

      {tab === 'orders' && (
        <div>
          {orders.map((order) => (
            <div key={order.id} style={{ border: '1px solid #eee', borderRadius: 8, padding: '1rem', marginBottom: '1rem' }}>
              <p><b>{order.customer_name}</b> — {order.customer_phone}</p>
              <p>{order.customer_address}, {order.customer_city}, {order.customer_state} - {order.customer_pincode}</p>
              <p>
                {order.items.map((item, i) => (
                  <span key={i}>{item.name} ({item.size}) × {item.qty}{i < order.items.length - 1 ? ', ' : ''}</span>
                ))}
              </p>
              <p>Total: ₹{order.total_amount} | Payment ID: {order.razorpay_payment_id}</p>
              <p style={{ color: '#888', fontSize: '0.85rem' }}>{new Date(order.created_at).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'reviews' && (
        <div>
          {reviews.map((review) => (
            <div key={review.id} style={{ border: '1px solid #eee', borderRadius: 8, padding: '1rem', marginBottom: '1rem' }}>
              <p><b>{review.customer_name}</b> — {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
              <p>{review.review_text}</p>
              <p style={{ color: '#888', fontSize: '0.85rem' }}>{new Date(review.created_at).toLocaleString()}</p>
              <button
                onClick={() => toggleApproval(review.id, review.approved)}
                style={{
                  padding: '0.4rem 1rem',
                  background: review.approved ? '#888' : '#2e7d32',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  cursor: 'pointer',
                  marginTop: '0.5rem',
                }}
              >
                {review.approved ? 'Unapprove' : 'Approve'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
