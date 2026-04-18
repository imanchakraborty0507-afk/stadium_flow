import { useState, useEffect } from 'react';
import { MapPin, Navigation2, Users, DoorOpen } from 'lucide-react';

export default function InteractiveMap() {
  const [zones, setZones] = useState([
    { id: 1, name: 'North Gate', density: 85, color: 'var(--danger)' },
    { id: 2, name: 'South Gate', density: 30, color: 'var(--success)' },
    { id: 3, name: 'Concourse A', density: 65, color: 'var(--warning)' },
    { id: 4, name: 'Concourse B', density: 45, color: 'var(--success)' },
    { id: 5, name: 'Merch Store', density: 90, color: 'var(--danger)' },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setZones(prev => prev.map(zone => {
        const newDensity = Math.max(10, Math.min(100, zone.density + (Math.random() * 10 - 5)));
        let color = 'var(--success)';
        if (newDensity > 80) color = 'var(--danger)';
        else if (newDensity > 50) color = 'var(--warning)';
        
        return { ...zone, density: newDensity, color };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <h3>Live Venue Map</h3>
        <span className="status-badge status-green">
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'currentColor', marginRight: 6, display: 'inline-block' }}></span>
          Live Sync
        </span>
      </div>

      {/* Mock Map Visualization */}
      <div className="glass-panel" style={{ height: '340px', position: 'relative', overflow: 'hidden', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.2)' }}>
        
        {/* Seating Area (Outer Division) */}
        <div style={{ width: '85%', height: '85%', border: '25px solid rgba(255,255,255,0.06)', borderRadius: '24px', position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}>
          
          {/* Ground/Pitch (Inner Division) */}
          <div style={{ width: '55%', height: '70%', border: '2px solid rgba(255,255,255,0.15)', background: 'rgba(34, 197, 94, 0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ width: '2px', height: '100%', background: 'rgba(255,255,255,0.1)' }}></div>
            <div style={{ width: '40px', height: '40px', border: '2px solid rgba(255,255,255,0.1)', borderRadius: '50%', position: 'absolute' }}></div>
          </div>
        </div>

        {/* 4 Exits on corners */}
        <div style={{ position: 'absolute', top: '2%', left: '2%', display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(239, 68, 68, 0.15)', padding: '4px 8px', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.4)', fontSize: '0.65rem', color: 'var(--text-main)', zIndex: 5 }}>
          <DoorOpen size={12} color="var(--danger)" /> Exit NW
        </div>
        <div style={{ position: 'absolute', top: '2%', right: '2%', display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(239, 68, 68, 0.15)', padding: '4px 8px', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.4)', fontSize: '0.65rem', color: 'var(--text-main)', zIndex: 5 }}>
          <DoorOpen size={12} color="var(--danger)" /> Exit NE
        </div>
        <div style={{ position: 'absolute', bottom: '2%', left: '2%', display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(239, 68, 68, 0.15)', padding: '4px 8px', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.4)', fontSize: '0.65rem', color: 'var(--text-main)', zIndex: 5 }}>
          <DoorOpen size={12} color="var(--danger)" /> Exit SW
        </div>
        <div style={{ position: 'absolute', bottom: '2%', right: '2%', display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(239, 68, 68, 0.15)', padding: '4px 8px', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.4)', fontSize: '0.65rem', color: 'var(--text-main)', zIndex: 5 }}>
          <DoorOpen size={12} color="var(--danger)" /> Exit SE
        </div>
        
        {/* Current Location Pin (in the seating area) */}
        <div style={{ position: 'absolute', top: '20%', left: '25%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
          <div style={{ background: 'var(--accent)', borderRadius: '50%', padding: '4px', boxShadow: '0 0 20px var(--accent)' }}>
            <Navigation2 size={16} color="white" style={{ transform: 'rotate(45deg)' }} />
          </div>
          <div style={{ background: 'var(--accent-glow)', width: '40px', height: '40px', borderRadius: '50%', position: 'absolute', animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite' }}></div>
        </div>

        {/* Heatmap Nodes */}
        {zones.map((zone, i) => {
          const positions = [
            { top: '15%', left: '50%' }, // North Gate
            { top: '85%', left: '50%' }, // South Gate
            { top: '50%', left: '10%' }, // Concourse A
            { top: '50%', left: '90%' }, // Concourse B
            { top: '80%', left: '80%' }, // Merch Store
          ];
          return (
            <div key={zone.id} style={{
              position: 'absolute',
              ...positions[i],
              width: `${zone.density * 1.5}px`,
              height: `${zone.density * 1.5}px`,
              background: `radial-gradient(circle, ${zone.color} 0%, transparent 70%)`,
              transform: 'translate(-50%, -50%)',
              opacity: 0.6,
              transition: 'all 1s ease',
              zIndex: 1
            }}></div>
          );
        })}

        <style>{`
          @keyframes ping {
            75%, 100% { transform: scale(2); opacity: 0; }
          }
        `}</style>
      </div>

      <h4 className="mb-4">Crowd Density</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {zones.map(zone => (
          <div key={zone.id} className="glass-panel" style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '8px' }}>
                <MapPin size={20} color={zone.color} />
              </div>
              <span style={{ fontWeight: 500 }}>{zone.name}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={16} color="var(--text-muted)" />
              <div style={{ width: '100px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${zone.density}%`, height: '100%', background: zone.color, transition: 'all 1s ease' }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="btn mt-4" style={{ width: '100%' }}>
        Find Quickest Route to Exit
      </button>
    </div>
  );
}
