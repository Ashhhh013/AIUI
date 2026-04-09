import { useState } from 'react';
import VoiceInterface from './pages/VoiceInterface';
import WorkoutTracker from './pages/WorkoutTracker';

type Page = 'voice' | 'workout';

const NAV_HEIGHT = 48;

const navBarStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  height: NAV_HEIGHT,
  zIndex: 1000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  background: 'rgba(0,0,0,0.75)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  borderBottom: '1px solid rgba(255,255,255,0.08)',
};

interface TabBtnProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const TabBtn = ({ active, onClick, children }: TabBtnProps) => (
  <button
    onClick={onClick}
    style={{
      padding: '6px 20px',
      borderRadius: 20,
      border: active ? '1px solid #27eab6' : '1px solid rgba(255,255,255,0.15)',
      background: active ? 'rgba(39,234,182,0.12)' : 'transparent',
      color: active ? '#27eab6' : '#aaa',
      fontSize: 13,
      fontWeight: active ? 600 : 400,
      cursor: 'pointer',
      transition: 'all 0.15s ease',
      letterSpacing: '0.3px',
    }}
  >
    {children}
  </button>
);

const App = () => {
  const [page, setPage] = useState<Page>('voice');

  return (
    <div style={{ minHeight: '100vh', background: '#000' }}>
      <nav style={navBarStyle}>
        <TabBtn active={page === 'voice'} onClick={() => setPage('voice')}>
          🎙 语音助手
        </TabBtn>
        <TabBtn active={page === 'workout'} onClick={() => setPage('workout')}>
          💪 运动计划
        </TabBtn>
      </nav>

      {/* Voice page: always mounted so VAD stays initialised; hidden when not active */}
      <div style={{ display: page === 'voice' ? 'block' : 'none' }}>
        <VoiceInterface />
      </div>

      {page === 'workout' && (
        <div style={{ paddingTop: NAV_HEIGHT }}>
          <WorkoutTracker />
        </div>
      )}
    </div>
  );
};

export default App;
