import { useState } from 'react';
import { Map, Coffee, Activity, Radio, Users } from 'lucide-react';
import InteractiveMap from './components/InteractiveMap';
import SmartConcessions from './components/SmartConcessions';
import FacilityStatus from './components/FacilityStatus';
import LiveUpdates from './components/LiveUpdates';
import CheckInStatus from './components/CheckInStatus';

function App() {
  const [activeTab, setActiveTab] = useState('map');

  const renderContent = () => {
    switch (activeTab) {
      case 'map':
        return <InteractiveMap />;
      case 'checkin':
        return <CheckInStatus />;
      case 'food':
        return <SmartConcessions />;
      case 'facilities':
        return <FacilityStatus />;
      case 'updates':
        return <LiveUpdates />;
      default:
        return <InteractiveMap />;
    }
  };

  return (
    <div className="app-container">
      {/* Top Header */}
      <header 
        className="flex-between glass-panel" 
        style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)', borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0 }}
      >
        <div>
          <h2 className="text-gradient">StadiumFlow</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Section 114, Row G</p>
        </div>
        <div style={{ background: 'var(--accent)', padding: '8px', borderRadius: '50%', boxShadow: '0 0 15px var(--accent-glow)' }}>
          <Radio size={20} color="white" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="content-area">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button 
          className={`nav-item ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => setActiveTab('map')}
        >
          <Map size={24} />
          <span>Map</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'checkin' ? 'active' : ''}`}
          onClick={() => setActiveTab('checkin')}
        >
          <Users size={24} />
          <span>Crowd</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'food' ? 'active' : ''}`}
          onClick={() => setActiveTab('food')}
        >
          <Coffee size={24} />
          <span>Order</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'facilities' ? 'active' : ''}`}
          onClick={() => setActiveTab('facilities')}
        >
          <Activity size={24} />
          <span>Status</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'updates' ? 'active' : ''}`}
          onClick={() => setActiveTab('updates')}
        >
          <Radio size={24} />
          <span>Live</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
