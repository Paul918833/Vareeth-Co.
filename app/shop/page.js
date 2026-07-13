'use client';
import { useState } from 'react';
import Script from 'next/script';

const products = [
  { id: 'chilli', name: 'Chilli Powder', price: 180, image: '/products/chilli.jpg' },
  { id: 'kashmiri-chilli', name: 'Kashmiri Chilli Powder', price: 200, image: '/products/kashmiri-chilli.jpg' },
  { id: 'coriander', name: 'Coriander Powder', price: 150, image: '/products/coriander.jpg' },
  { id: 'turmeric', name: 'Turmeric Powder', price: 160, image: '/products/turmeric.jpg' },
  { id: 'garam-masala', name: 'Garam Masala', price: 220, image: '/products/garam-masala.jpg' },
];

const KERALA_SHIPPING = 0;
const OTHER_STATE_SHIPPING = 50;

export default function ShopPage() {
  const [cart, setCart] = useState({});
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', state: '', pincode: '' });
  const [placing, setPlacing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id) => setCart((c) => ({ ...c, [id]: Math.max((c[id] || 0) - 1, 0) }));

  const cartItems = products.filter((p) => cart[p.id] > 0).map((p) => ({ ...p, qty: cart[p.id] }));
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const isKerala = form.state.trim().toLowerCase() === 'kerala';
  const shipping = subtotal > 0 ? (isKerala ? KERALA_SHIPPING : OTHER_STATE_SHIPPING) : 0;
  const grandTotal = subtotal + shipping;

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCheckout = async () => {
    if (!form.name || !form.phone || !form.address || !form.city || !form.state || !form.pincode) {
      alert('Please fill in all delivery details.');
      return;
    }
    if (subtotal === 0) {
      alert('Your cart is empty.');
      return;
    }
    setPlacing(true);

    const orderRes = await fetch('/api/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: grandTotal }),
    });
    const order = await orderRes.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: 'INR',
      name: 'Vareeth & Co.',
      description: 'Premium Kerala Spices',
      order_id: order.id,
      handler: async function (response) {
        const verifyRes = await fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            customer: form,
            cart: cartItems,
            subtotal,
            shipping,
            amount: grandTotal,
          }),
        });
        const result = await verifyRes.json();
        if (result.verified) {
          setOrderPlaced(true);
          setCart({});
        } else {
          alert('Payment verification failed. Please contact us at vareethco@gmail.com.');
        }
        setPlacing(false);
      },
      prefill: { name: form.name, contact: form.phone },
      theme: { color: '#B33A1E' },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
    rzp.on('payment.failed', () => {
      alert('Payment failed. Please try again.');
      setPlacing(false);
    });
  };

  if (orderPlaced) {
    return (
      <div style={{ maxWidth: 600, margin: '4rem auto', textAlign: 'center', padding: '1rem' }}>
        <h1>Thank you!</h1>
        <p>Your order has been placed. We'll reach out on {form.phone} to confirm delivery.</p>
        <button onClick={() => setOrderPlaced(false)} style={{ marginTop: '1rem', padding: '0.5rem 1.5rem' }}>
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1rem' }}>
        <h1>Shop Vareeth & Co.</h1>
        <p style={{ color: '#666' }}>Premium Kerala spices, ground fresh from our family mill in Angamaly.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
          {products.map((p) => (
            <div key={p.id} style={{ border: '1px solid #eee', borderRadius: 8, padding: '1rem' }}>
              <img src={p.image} alt={p.name} style={{ width: '100%', borderRadius: 6, aspectRatio: '1', objectFit: 'cover' }} />
              <h3 style={{ margin: '0.75rem 0 0.25rem' }}>{p.name}</h3>
              <p style={{ margin: 0, fontWeight: 600 }}>₹{p.price}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: '0.5rem' }}>
                <button onClick={() => removeFromCart(p.id)} style={qtyBtn}>-</button>
                <span>{cart[p.id] || 0}</span>
                <button onClick={() => addToCart(p.id)} style={qtyBtn}>+</button>
              </div>
            </div>
          ))}
        </div>

        {cartItems.length > 0 && (
          <div style={{ marginTop: '2.5rem', borderTop: '1px solid #ccc', paddingTop: '1.5rem' }}>
            <h2>Delivery Details</h2>
            <input name="name" placeholder="Full Name" value={form.name} onChange={handleFormChange} style={inputStyle} />
            <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleFormChange} style={inputStyle} />
            <input name="address" placeholder="Address" value={form.address} onChange={handleFormChange} style={inputStyle} />
            <input name="city" placeholder="City" value={form.city} onChange={handleFormChange} style={inputStyle} />
            <input name="state" placeholder="State" value={form.state} onChange={handleFormChange} style={inputStyle} />
            <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleFormChange} style={inputStyle} />

            <div style={{ marginTop: '1rem' }}>
              <p>Subtotal: ₹{subtotal}</p>
              <p>Shipping: {shipping === 0 ? 'Free' : `₹${shipping}`} {form.state && (isKerala ? '(within Kerala)' : '(outside Kerala)')}</p>
              <h3>Total: ₹{grandTotal}</h3>
            </div>

            <button
              onClick={handleCheckout}
              disabled={placing}
              style={{ padding: '0.75rem 1.75rem', background: '#B33A1E', color: '#fff', border: 'none', borderRadius: 6, fontSize: '1rem', cursor: 'pointer' }}
            >
              {placing ? 'Processing...' : `Pay ₹${grandTotal}`}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

const inputStyle = { display: 'block', width: '100%', margin: '0.5rem 0', padding: '0.6rem', border: '1px solid #ddd', borderRadius: 4 };
const qtyBtn = { width: 28, height: 28, border: '1px solid #ccc', borderRadius: 4, background: '#fff', cursor: 'pointer' };
