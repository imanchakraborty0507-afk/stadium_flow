import { Bell, AlertTriangle, CalendarCheck, Share2 } from 'lucide-react';

export default function LiveUpdates() {
  const updates = [
    { id: 1, type: 'alert', title: 'Half-time Show Update', time: '2m ago', content: 'The halftime show will begin in 15 minutes. Head to your seats soon!', icon: AlertTriangle, color: 'var(--warning)' },
    { id: 2, type: 'info', title: 'Merch Discount', time: '15m ago', content: 'Flash sale! 20% off all jerseys at the North Gate store for the next hour.', icon: Bell, color: 'var(--accent)' },
    { id: 3, type: 'event', title: 'Game Started', time: '45m ago', content: 'The match has officially begun. Enjoy the game!', icon: CalendarCheck, color: 'var(--success)' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <h3>Live Updates</h3>
        <button style={{ background: 'none', border: 'none', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
          <Share2 size={16} />
          <span style={{ fontSize: '0.85rem' }}>Share</span>
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
        {/* Timeline Line */}
        <div style={{ position: 'absolute', left: '20px', top: '10px', bottom: '10px', width: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }}></div>

        {updates.map((update, index) => {
          const Icon = update.icon;
          return (
            <div key={update.id} style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1 }}>
              {/* Icon / Timeline dot */}
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-darker)', display: 'flex', justifyContent: 'center', alignItems: 'center', border: `2px solid ${update.color}`, flexShrink: 0 }}>
                <Icon size={18} color={update.color} />
              </div>

              {/* Card */}
              <div className="glass-panel" style={{ flex: 1, padding: '16px' }}>
                <div className="flex-between mb-2">
                  <span style={{ fontWeight: 600, color: update.color }}>{update.title}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{update.time}</span>
                </div>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-main)' }}>
                  {update.content}
                </p>
                
                {index === 0 && (
                  <button className="btn-outline mt-4" style={{ width: '100%', padding: '8px', fontSize: '0.85rem' }}>
                    View Event Details
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
