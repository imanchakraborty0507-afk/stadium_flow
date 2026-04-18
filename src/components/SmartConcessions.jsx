import { useState } from 'react';
import { ShoppingBag, Clock, ChevronRight, Plus, ArrowLeft, Minus, MapPin } from 'lucide-react';

export default function SmartConcessions() {
  const [activeView, setActiveView] = useState('stores'); // 'stores', 'menu', 'cart'
  const [selectedStore, setSelectedStore] = useState(null);
  const [cart, setCart] = useState([]);

  // Data
  const stores = [
    { id: 's1', name: 'Grill Master', category: 'Burgers & Hot Dogs', wait: '5m', distance: 'Sec 112' },
    { id: 's2', name: 'Stadium Sips', category: 'Cold Beverages', wait: '2m', distance: 'Sec 114' },
    { id: 's3', name: 'Nacho Nation', category: 'Mexican Snacks', wait: '8m', distance: 'Sec 118' },
  ];

  const menus = {
    's1': [
      { id: 'm1', name: 'Classic Burger', price: 250, image: '🍔' },
      { id: 'm2', name: 'Stadium Dog', price: 150, image: '🌭' },
      { id: 'm7', name: 'Crispy Fries', price: 100, image: '🍟' },
    ],
    's2': [
      { id: 'm3', name: 'Draft Beer', price: 350, image: '🍺' },
      { id: 'm4', name: 'Large Soda', price: 80, image: '🥤' },
    ],
    's3': [
      { id: 'm5', name: 'Loaded Nachos', price: 200, image: '🌮' },
      { id: 'm6', name: 'Giant Pretzel', price: 120, image: '🥨' },
    ]
  };

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing.qty === 1) {
        return prev.filter(i => i.id !== id);
      }
      return prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i);
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // Render Stores
  const renderStores = () => (
    <>
      <div className="flex-between mb-4">
        <h3>Concessions Near You</h3>
        <span className="status-badge status-green">Delivering to Sec 114</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {stores.map(store => (
          <div key={store.id} className="glass-panel" style={{ padding: '16px', display: 'flex', gap: '16px', alignItems: 'center', cursor: 'pointer' }} onClick={() => { setSelectedStore(store); setActiveView('menu'); }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <ShoppingBag color="var(--accent)" />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ marginBottom: '4px' }}>{store.name}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '8px' }}>{store.category}</p>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: 'var(--text-main)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 6px', borderRadius: '4px', color: 'var(--success)' }}>
                  <Clock size={12} /> {store.wait} wait
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                  <MapPin size={12} /> {store.distance}
                </span>
              </div>
            </div>
            <ChevronRight color="var(--text-muted)" />
          </div>
        ))}
      </div>
    </>
  );

  // Render Menu
  const renderMenu = () => (
    <>
      <div className="flex-between mb-4">
        <button onClick={() => setActiveView('stores')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', padding: 0 }}>
          <ArrowLeft size={16} /> Back
        </button>
        <span className="status-badge status-green">Delivering to Sec 114</span>
      </div>
      <h3 className="mb-4">{selectedStore.name} Menu</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '80px' }}>
        {menus[selectedStore.id].map(item => {
          const inCart = cart.find(i => i.id === item.id);
          return (
            <div key={item.id} className="glass-panel" style={{ padding: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem' }}>
                {item.image}
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: '4px' }}>{item.name}</h4>
                <p style={{ color: 'var(--accent)', fontWeight: 600 }}>₹{item.price}</p>
              </div>
              
              {inCart ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '20px', padding: '4px 8px', border: '1px solid var(--accent)' }}>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: 'var(--text-main)', display: 'flex', cursor: 'pointer' }}><Minus size={16} /></button>
                  <span style={{ fontWeight: 600 }}>{inCart.qty}</span>
                  <button onClick={() => addToCart(item)} style={{ background: 'none', border: 'none', color: 'var(--text-main)', display: 'flex', cursor: 'pointer' }}><Plus size={16} /></button>
                </div>
              ) : (
                <button onClick={() => addToCart(item)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--accent)', color: 'var(--accent)', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', transition: 'transform 0.1s' }} onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.9)'} onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                  <Plus size={20} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <div style={{ position: 'fixed', bottom: '90px', left: '50%', transform: 'translateX(-50%)', width: 'calc(100% - 40px)', maxWidth: '440px', zIndex: 100, animation: 'fadeIn 0.3s ease' }}>
          <button className="btn flex-between" style={{ width: '100%', padding: '16px', boxShadow: '0 8px 32px rgba(59, 130, 246, 0.5)', background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)' }} onClick={() => setActiveView('cart')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShoppingBag size={20} />
              <span style={{ fontWeight: 600 }}>View Cart ({cartCount})</span>
            </div>
            <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>₹{cartTotal} <ChevronRight size={18} style={{ verticalAlign: 'middle', marginLeft: '4px' }} /></span>
          </button>
        </div>
      )}
    </>
  );

  // Render Cart
  const renderCart = () => {
    const tax = cartTotal * 0.05; // 5% GST for food
    const fee = 50.00; // 50 Rupees delivery fee
    const finalTotal = cartTotal + tax + fee;

    return (
      <>
        <div className="flex-between mb-4">
          <button onClick={() => setActiveView('menu')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', padding: 0 }}>
            <ArrowLeft size={16} /> Back to Menu
          </button>
        </div>
        <h3 className="mb-4">Your Order</h3>

        <div className="glass-panel" style={{ padding: '20px', marginBottom: '24px' }}>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '1.8rem', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '12px' }}>{item.image}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '4px' }}>{item.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Qty: {item.qty}</span>
                    <span style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600 }}>₹{item.price} ea</span>
                  </div>
                </div>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>₹{item.price * item.qty}</div>
            </div>
          ))}

          {/* Bill Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '8px' }}>
            <div className="flex-between" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="flex-between" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <span>Tax / GST (5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="flex-between" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <span>In-Seat Delivery Fee</span>
              <span>₹{fee.toFixed(2)}</span>
            </div>
            <div className="flex-between mt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', fontSize: '1.3rem', fontWeight: 700 }}>
              <span>Total</span>
              <span className="text-gradient">₹{finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <button className="btn" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', background: '#000', border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
          Checkout with UPI
        </button>
      </>
    );
  };

  return (
    <div className="animate-fade-in">
      {activeView === 'stores' && renderStores()}
      {activeView === 'menu' && renderMenu()}
      {activeView === 'cart' && renderCart()}
    </div>
  );
}
