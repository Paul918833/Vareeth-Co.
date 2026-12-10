'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Script from 'next/script';
import Link from 'next/link';

const products = [
  {
    id: 'chilli',
    name: 'Chilli Powder',
    image: '/chili.PNG',
    variants: [
      { size: '100g', price: 111, mrp: 125 },
      { size: '250g', price: 228, mrp: 255 },
      { size: '500g', price: 359, mrp: 395 },
    ],
  },
  {
    id: 'kashmiri-chilli',
    name: 'Kashmiri Chilli Powder',
    image: '/kashmiri.PNG',
    variants: [
      { size: '100g', price: 205, mrp: 230 },
      { size: '250g', price: 469, mrp: 520 },
      { size: '500g', price: 910, mrp: 1005 },
    ],
  },
  {
    id: 'coriander',
    name: 'Coriander Powder',
    image: '/coriander.PNG',
    variants: [
      { size: '100g', price: 150, mrp: 167 },
      { size: '250g', price: 194, mrp: 215 },
      { size: '500g', price: 359, mrp: 395 },
    ],
  },
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    image: '/turmeric.JPG',
    variants: [
      { size: '100g', price: 87, mrp: 100 },
      { size: '250g', price: 175, mrp: 195 },
      { size: '500g', price: 322, mrp: 355 },
    ],
  },
  {
    id: 'garam-masala',
    name: 'Garam Masala',
    image: '/garam-masala.PNG',
    variants: [
      { size: '100g', price: 175, mrp: 195 },
      { size: '250g', price: 396, mrp: 440 },
      { size: '500g', price: 763, mrp: 840 },
    ],
  },
  {
    id: 'puttu-powder',
    name: 'Steamed Puttu Powder',
    image: '/puttu-powder.jpg',
    variants: [{ size: '500g', price: 102, mrp: 115 }],
  },
  {
    id: 'spice-box',
    name: 'Spice Box Combo',
    image: '/spice-box_1.jpg',
    variants: [{ size: '5 × 250g', price: 2000, mrp: 2200 }],
  },
];

const KERALA_SHIPPING = 0;
const OTHER_STATE_SHIPPING = 50;

function ShopPageContent() {
  const searchParams = useSearchParams();
  const [cart, setCart] = useState({});
  const [selectedSize, setSelectedSize] = useState(
    Object.fromEntries(products.map((p) => [p.id, p.variants[0].size]))
  );
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '' });
  const [placing, setPlacing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cartKey = (productId, size) => `${productId}__${size}`;

  const addToCart = (productId, size) => {
    const key = cartKey(productId, size);
    setCart((c) => ({ ...c, [key]: (c[key] || 0) + 1 }));
  };
  const removeFromCart = (productId, size) => {
    const key = cartKey(productId, size);
    setCart((c) => ({ ...c, [key]: Math.max((c[key] || 0) - 1, 0) }));
  };

  useEffect(() => {
    const addId = searchParams.get('add');
    if (addId) {
      const product = products.find((p) => p.id === addId);
      if (product) {
        addToCart(product.id, product.variants[0].size);
        setTimeout(() => {
          document.getElementById('cart-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 200);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cartItems = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([key, qty]) => {
      const [productId, size] = key.split('__');
      const product = products.find((p) => p.id === productId);
      const variant = product.variants.find((v) => v.size === size);
      return { productId, name: product.name, size, price: variant.price, qty };
    });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const isKerala = form.state.trim().toLowerCase() === 'kerala';
  const shipping = subtotal > 0 ? (isKerala ? KERALA_SHIPPING : OTHER_STATE_SHIPPING) : 0;
  const grandTotal = subtotal + shipping;

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCheckout = async () => {
    if (!form.name || !form.email || !form.phone || !form.address || !form.city || !form.state || !form.pincode) {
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
      order_id: order.orderId,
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
      prefill: { name: form.name, contact: form.phone, email: form.email },
      theme: { color: '#D4AF37' },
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
      <div style={{ minHeight: '100vh', background: '#2C1810', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
        <div style={{ maxWidth: 500, width: '100%', textAlign: 'center', background: '#4A3428', padding: 'clamp(1.5rem, 5vw, 3rem) clamp(1rem, 4vw, 2rem)', borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
          <h1 style={{ color: '#D4AF37', fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: '1rem' }}>Thank you!</h1>
          <p style={{ color: '#F5F1E8', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Your order has been placed. We&apos;ll reach out on {form.phone} to confirm delivery, and a confirmation has been sent to {form.email}.</p>
          <button
            onClick={() => setOrderPlaced(false)}
            style={{ marginTop: '1.5rem', padding: '0.75rem 2rem', minHeight: 44, background: '#D4AF37', color: '#2C1810', border: 'none', borderRadius: 6, fontWeight: 600, cursor: 'pointer', fontSize: '1rem' }}
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div style={{ minHeight: '100vh', background: '#2C1810', paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem clamp(1rem, 4vw, 2rem)' }}>
          <h1 style={{ color: '#F5F1E8', fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 700, marginBottom: '0.5rem' }}>Shop Vareeth & Co.</h1>
          <p style={{ color: '#A89080', marginBottom: '2rem', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Premium Kerala spices, ground fresh from our family mill in Angamaly.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1.5rem' }}>
            {products.map((p) => {
              const size = selectedSize[p.id];
              const variant = p.variants.find((v) => v.size === size);
              const key = cartKey(p.id, size);
              const qty = cart[key] || 0;
              const discountPct = variant.mrp ? Math.round(((variant.mrp - variant.price) / variant.mrp) * 100) : 0;

              return (
                <div key={p.id} style={{ background: '#4A3428', border: '1px solid rgba(212,175,55,0.15)', borderRadius: 10, padding: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                  <Link href={`/shop/${p.id}`}>
                    <img src={p.image} alt={p.name} style={{ width: '100%', borderRadius: 8, aspectRatio: '1', objectFit: 'cover' }} />
                  </Link>
                  <Link href={`/shop/${p.id}`} style={{ textDecoration: 'none' }}>
                    <h3 style={{ margin: '0.85rem 0 0.25rem', color: '#F5F1E8', fontSize: 'clamp(1rem, 2.5vw, 1.1rem)', fontWeight: 600 }}>{p.name}</h3>
                  </Link>

                  <div style={{ display: 'flex', gap: 6, margin: '0.6rem 0', flexWrap: 'wrap' }}>
                    {p.variants.map((v) => (
                      <button
                        key={v.size}
                        onClick={() => setSelectedSize((prev) => ({ ...prev, [p.id]: v.size }))}
                        style={{
                          padding: '0.4rem 0.75rem',
                          minHeight: 36,
                          borderRadius: 999,
                          border: v.size === size ? '2px solid #D4AF37' : '1px solid rgba(168,144,128,0.5)',
                          background: v.size === size ? '#D4AF37' : 'transparent',
                          color: v.size === size ? '#2C1810' : '#A89080',
                          fontSize: '0.85rem',
                          fontWeight: v.size === size ? 600 : 400,
                          cursor: 'pointer',
                        }}
                      >
                        {v.size}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' }}>
                    <p style={{ margin: 0, fontWeight: 700, color: '#D4AF37', fontSize: 'clamp(1.1rem, 3vw, 1.3rem)' }}>₹{variant.price}</p>
                    {variant.mrp ? (
                      <>
                        <span style={{ color: '#A89080', fontSize: '0.85rem' }}>
                          M.R.P: <span style={{ textDecoration: 'line-through' }}>₹{variant.mrp}</span>
                        </span>
                        <span style={{ color: '#8FBF8F', fontSize: '0.85rem', fontWeight: 600 }}>
                          ({discountPct}% off)
                        </span>
                      </>
                    ) : null}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: '0.6rem' }}>
                    <button onClick={() => removeFromCart(p.id, size)} style={qtyBtn}>−</button>
                    <span style={{ color: '#F5F1E8', fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{qty}</span>
                    <button onClick={() => addToCart(p.id, size)} style={qtyBtn}>+</button>
                  </div>
                </div>
              );
            })}
          </div>

          {cartItems.length > 0 && (
            <div id="cart-section" style={{ marginTop: '3rem', background: '#4A3428', borderRadius: 12, padding: 'clamp(1.25rem, 4vw, 2rem)', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
              <h2 style={{ color: '#F5F1E8', fontSize: 'clamp(1.15rem, 3vw, 1.4rem)', marginBottom: '1rem' }}>Your Cart</h2>
              {cartItems.map((item) => (
                <p key={`${item.productId}__${item.size}`} style={{ margin: '0.35rem 0', color: '#A89080', fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>
                  {item.name} ({item.size}) × {item.qty} — ₹{item.price * item.qty}
                </p>
              ))}

              <h2 style={{ marginTop: '2rem', color: '#F5F1E8', fontSize: 'clamp(1.15rem, 3vw, 1.4rem)', marginBottom: '1rem' }}>Delivery Details</h2>
              <input name="name" placeholder="Full Name" value={form.name} onChange={handleFormChange} style={inputStyle} />
              <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleFormChange} style={inputStyle} />
              <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleFormChange} style={inputStyle} />
              <input name="address" placeholder="Address" value={form.address} onChange={handleFormChange} style={inputStyle} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.5rem' }}>
                <input name="city" placeholder="City" value={form.city} onChange={handleFormChange} style={{ ...inputStyle, margin: '0.5rem 0' }} />
                <input name="state" placeholder="State" value={form.state} onChange={handleFormChange} style={{ ...inputStyle, margin: '0.5rem 0' }} />
                <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleFormChange} style={{ ...inputStyle, margin: '0.5rem 0' }} />
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(212,175,55,0.2)' }}>
                <p style={{ color: '#A89080', margin: '0.25rem 0', fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>Subtotal: ₹{subtotal}</p>
                <p style={{ color: '#A89080', margin: '0.25rem 0', fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>
                  Shipping: {shipping === 0 ? 'Free' : `₹${shipping}`} {form.state && (isKerala ? '(within Kerala)' : '(outside Kerala)')}
                </p>
                <h3 style={{ color: '#D4AF37', fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', marginTop: '0.5rem' }}>Total: ₹{grandTotal}</h3>
              </div>

              <button
                onClick={handleCheckout}
                disabled={placing}
                style={{
                  marginTop: '1rem',
                  width: '100%',
                  padding: '0.85rem 2rem',
                  minHeight: 48,
                  background: '#D4AF37',
                  color: '#2C1810',
                  border: 'none',
                  borderRadius: 8,
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  opacity: placing ? 0.6 : 1,
                }}
              >
                {placing ? 'Processing...' : `Pay ₹${grandTotal}`}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#2C1810' }} />}>
      <ShopPageContent />
    </Suspense>
  );
}

const inputStyle = {
  display: 'block',
  width: '100%',
  margin: '0.5rem 0',
  padding: '0.7rem',
  minHeight: 44,
  border: '1px solid rgba(168,144,128,0.4)',
  borderRadius: 6,
  fontSize: '0.95rem',
  background: '#2C1810',
  color: '#F5F1E8',
  boxSizing: 'border-box',
};
const qtyBtn = {
  width: 40,
  height: 40,
  border: '1px solid rgba(168,144,128,0.5)',
  borderRadius: 6,
  background: 'transparent',
  color: '#D4AF37',
  cursor: 'pointer',
  fontSize: '1.1rem',
};
