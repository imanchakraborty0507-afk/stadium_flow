import { Droplets, ShieldPlus, ChevronRight } from 'lucide-react';

export default function FacilityStatus() {
  const restrooms = [
    { id: 1, name: 'Men\'s Restroom (Sec 112)', status: 'green', wait: '1m', distance: '120ft' },
    { id: 2, name: 'Women\'s Restroom (Sec 115)', status: 'yellow', wait: '4m', distance: '150ft' },
    { id: 3, name: 'Family Restroom (Sec 116)', status: 'red', wait: '10m', distance: '200ft' },
    { id: 4, name: 'Men\'s Restroom (Sec 120)', status: 'green', wait: 'No wait', distance: '300ft' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'green': return 'var(--success)';
      case 'yellow': return 'var(--warning)';
      case 'red': return 'var(--danger)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <h3>Facilities Near You</h3>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <button style={{ flex: 1, padding: '16px', borderRadius: '16px', background: 'var(--accent)', border: 'none', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)' }}>
          <Droplets size={24} />
          <span style={{ fontWeight: 600 }}>Restrooms</span>
        </button>
        <button style={{ flex: 1, padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <ShieldPlus size={24} color="var(--accent)" />
          <span style={{ fontWeight: 500 }}>First Aid</span>
        </button>
      </div>

      <h4 className="mb-4 text-gradient">Live Wait Times</h4>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {restrooms.map(room => (
          <div key={room.id} className="glass-panel" style={{ padding: '16px', borderLeft: `4px solid ${getStatusColor(room.status)}` }}>
            <div className="flex-between mb-2">
              <span style={{ fontWeight: 600 }}>{room.name}</span>
              <span style={{ color: getStatusColor(room.status), fontWeight: 600, fontSize: '0.9rem' }}>{room.wait}</span>
            </div>
            
            <div className="flex-between" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <span>{room.distance} away</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent)', cursor: 'pointer' }}>
                <span>Route</span>
                <ChevronRight size={14} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
