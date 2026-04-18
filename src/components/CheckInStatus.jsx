import { useState, useEffect } from 'react';
import { Users, Ticket, UserCheck, TrendingUp } from 'lucide-react';

export default function CheckInStatus() {
  const totalCapacity = 65000;
  const [ticketsSold, setTicketsSold] = useState(62500);
  const [checkedIn, setCheckedIn] = useState(41250);

  // Simulate live check-ins
  useEffect(() => {
    const interval = setInterval(() => {
      setCheckedIn(prev => {
        const newCheckIns = prev + Math.floor(Math.random() * 15);
        return newCheckIns > ticketsSold ? ticketsSold : newCheckIns;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [ticketsSold]);

  const checkInPercentage = Math.round((checkedIn / ticketsSold) * 100);
  const capacityPercentage = Math.round((checkedIn / totalCapacity) * 100);

  // SVG Circle calculation
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (checkInPercentage / 100) * circumference;

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <h3>Live Check-in Status</h3>
        <span className="status-badge status-green">
          Live Data
        </span>
      </div>

      {/* Main Dial */}
      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '16px' }}>
          <svg width="160" height="160" viewBox="0 0 100 100">
            {/* Background Circle */}
            <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            {/* Progress Circle */}
            <circle 
              cx="50" cy="50" r="40" fill="transparent" stroke="var(--accent)" strokeWidth="8" 
              strokeDasharray={circumference} 
              strokeDashoffset={strokeDashoffset} 
              strokeLinecap="round" 
              transform="rotate(-90 50 50)" 
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
          </svg>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1 }}>{checkInPercentage}%</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Arrived</span>
          </div>
        </div>
        
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.9rem' }}>
          Real-time turnstile data ensures accurate crowd density tracking.
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
        <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="flex-between">
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '6px', borderRadius: '8px' }}>
              <UserCheck size={18} color="var(--accent)" />
            </div>
            <TrendingUp size={16} color="var(--success)" />
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{checkedIn.toLocaleString()}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Checked In</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="flex-between">
            <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '6px', borderRadius: '8px' }}>
              <Ticket size={18} color="var(--warning)" />
            </div>
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{ticketsSold.toLocaleString()}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tickets Sold</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: 'span 2' }}>
          <div className="flex-between">
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '6px', borderRadius: '8px' }}>
              <Users size={18} color="var(--success)" />
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--success)' }}>{capacityPercentage}% Full</span>
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{totalCapacity.toLocaleString()}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Venue Capacity</div>
          </div>
          {/* Capacity Progress Bar */}
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginTop: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${capacityPercentage}%`, height: '100%', background: 'var(--success)', transition: 'width 1s ease' }}></div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
