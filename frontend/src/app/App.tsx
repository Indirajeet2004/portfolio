import React from 'react';
import Sidebar from '../components/layout/Sidebar';
import ContentPanel from '../components/layout/ContentPanel';
import AmbientCanvas from '../components/ambient/AmbientCanvas';
import AtmosphericOverlay from '../components/ambient/AtmosphericOverlay';

function App() {
  return (
    <div className="min-h-screen w-full relative bg-bg overflow-x-hidden">
      {/* 3D Ambient Ornaments (Background Layer) */}
      <AmbientCanvas />
      
      {/* Seasonal Atmospheric Effects (Middle Layer) */}
      <AtmosphericOverlay />

      {/* Texture Overlays (Fixed Layers) */}
      <div className="texture-overlay"></div>
      <div className="vignette-overlay"></div>
      
      {/* Layout Shell */}
      <div className="flex flex-col lg:flex-row">
        <Sidebar />
        <ContentPanel />
      </div>
    </div>
  );
}

export default App;
