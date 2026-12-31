import React, { useEffect, useRef, useState } from 'react';

export default function Laptop({ project }) {
  const canvas = useRef(null);
  const device = useRef(null);
  const [status, setStatus] = useState('loading');
  const src = '/projects/' + project.preview;
  const latest = useRef(src);

  useEffect(() => {
    let active = true;
    const fallback = () => {
      if (!active) return;
      device.current?.dispose();
      device.current = null;
      setStatus('fallback');
    };
    if (!canvas.current.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })) {
      fallback();
      return;
    }
    import('./laptop3d.js').then(({ mountLaptop }) => {
      if (!active) return;
      device.current = mountLaptop(canvas.current, () => setStatus('ready'), fallback);
      device.current.setScreen(latest.current);
    }).catch(fallback);
    return () => {
      active = false;
      device.current?.dispose();
      device.current = null;
    };
  }, []);

  useEffect(() => {
    latest.current = src;
    device.current?.setScreen(src);
  }, [src]);

  return (
    <div className="device-view">
      {status !== 'ready' && (
        <div className="display-still">
          <img src={src} alt={project.name + ' website preview'} width="1280" height="820" />
        </div>
      )}
      <canvas className="laptop" ref={canvas} tabIndex={status === 'ready' ? 0 : -1}
        aria-hidden={status !== 'ready'} role="img"
        aria-label={`3D laptop showing ${project.name}. Drag or use arrow keys to rotate. Home resets the angle.`} />
      {status === 'ready' && <div className="device-tools">
        <svg width="19" height="18" viewBox="0 0 24 22" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true">
          <path d="M13 16c5.3-.3 9-2.2 9-5 0-3.1-4.5-5-10-5S2 7.9 2 11c0 2.2 2 3.8 5.7 4.5m-3-3 3.6 3.3-4 2.7"/>
        </svg>
        Drag to rotate
        <button type="button" onClick={() => device.current?.reset()}>Reset view</button>
      </div>}
    </div>
  );
}
