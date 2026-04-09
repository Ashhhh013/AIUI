import { useState } from 'react';
import RotateLoader from 'react-spinners/RotateLoader';
import { useMicVADWrapper } from '../hooks/useMicVADWrapper';
import { particleActions } from '../particle-manager.ts';
import Canvas from '../Canvas.tsx';

const VoiceInterface = () => {
  const [loading, setLoading] = useState(true);

  useMicVADWrapper(setLoading);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        width: '100vw',
      }}>
        <RotateLoader
          loading={loading}
          color={'#27eab6'}
          aria-label="Loading Spinner"
          data-testid="loader"
        />
      </div>
    );
  }

  return <Canvas draw={particleActions.draw} />;
};

export default VoiceInterface;
