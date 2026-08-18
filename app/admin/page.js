'use client';
import { useState } from 'react';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/admin-orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      const data = await res.json();
      setOrders(data.orders);
    } else {
      setError('Incorrect password');
    }
    setLoading(false);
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
      <h1>Orders ({orders.length})</h1>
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
  );
}
