import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { CallDetailsDrawer } from './CallDetailsDrawer';
import { HelpDrawer } from './HelpDrawer';
import { CreationModals } from './CreationModals';
import { useApp } from '../context/AppContext';
import phonesTileSvg from '../assets/phones-tile-light.svg?raw';

export const AppLayout: React.FC = () => {
  const { toastMsg, theme } = useApp();

  const patternColor =
    theme === 'dark' ? 'rgba(160, 170, 255, 0.2)' : 'rgba(91, 107, 255, 0.16)';

  const themedTileSvg = phonesTileSvg
    .replace(/stroke="#5B6BFF"/g, `stroke="${patternColor}"`)
    .replace(/stroke-opacity="0\.16"/g, '');

  const patternBgUrl = `url("data:image/svg+xml,${encodeURIComponent(themedTileSvg)}")`;

  return (
    <div className="app-shell">
      {/* AMBIENT GLASS BACKGROUND & SEAMLESS PHONE PATTERN */}
      <div className="bg-canvas" aria-hidden="true">
        <div className="bg-blob b1" />
        <div className="bg-blob b2" />
        <div className="bg-blob b3" />
        <div className="bg-pattern" style={{ backgroundImage: patternBgUrl }} />
      </div>

      {/* SIDEBAR NAVIGATION */}
      <Sidebar />

      {/* MAIN CONTENT SHELL */}
      <main className="main">
        <Topbar />
        <div className="content">
          <Outlet />
        </div>
      </main>

      {/* GLOBAL OVERLAYS (DRAWERS, MODALS & TOAST) */}
      <CallDetailsDrawer />
      <HelpDrawer />
      <CreationModals />
      {toastMsg && <div className="toast">✓ {toastMsg}</div>}
    </div>
  );
};
