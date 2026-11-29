import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MOCK_CURRENT_USER } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

export const Sidebar: React.FC = () => {
  const { t, sidebarOpen, setSidebarOpen, campaigns } = useApp();
  const location = useLocation();
  const activeCampCount = campaigns.filter((c) => c.status === 'Active').length;
  const isFlowsRoute = location.pathname.startsWith('/flows');

  const closeMobileSidebar = () => setSidebarOpen(false);

  return (
    <>
      <div
        className={`sidebar-bg ${sidebarOpen ? 'open' : ''}`}
        onClick={closeMobileSidebar}
      />
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} id="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Icon name="tooth" size={20} strokeWidth={1.5} style={{ color: '#FFFFFF' }} />
        </div>
        <div>
          <div className="brand-name">Anveli Dental</div>
          <div className="brand-sub">{t('brand_sub')}</div>
        </div>
      </div>

      <nav className="nav">
        {/* OVERVIEW */}
        <div className="nav-group">{t('nav_overview')}</div>
        <NavLink
          to="/dashboard"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive || location.pathname === '/' ? 'active' : ''}`}
        >
          <Icon name="dashboard" size={18} strokeWidth={1.5} />
          <span>{t('nav_dashboard')}</span>
        </NavLink>

        <NavLink
          to="/campaigns"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="megaphone" size={18} strokeWidth={1.5} />
          <span>{t('nav_campaigns')}</span>
          <span className="nav-badge teal">{activeCampCount}</span>
        </NavLink>

        <NavLink
          to="/segments"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="pie-chart" size={18} strokeWidth={1.5} />
          <span>{t('nav_segments')}</span>
        </NavLink>

        {/* OPERATIONS */}
        <div className="nav-group">{t('nav_ops')}</div>
        <NavLink
          to="/flows"
          onClick={closeMobileSidebar}
          className={() => `nav-item ${isFlowsRoute ? 'active' : ''}`}
        >
          <Icon name="workflow" size={18} strokeWidth={1.5} />
          <span>{t('nav_flows')}</span>
        </NavLink>

        <NavLink
          to="/calls"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="file-text" size={18} strokeWidth={1.5} />
          <span>{t('nav_calls')}</span>
        </NavLink>

        <NavLink
          to="/quality"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="check-circle" size={18} strokeWidth={1.5} />
          <span>{t('nav_quality')}</span>
          <span className="nav-badge">14</span>
        </NavLink>

        <NavLink
          to="/agents"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="users" size={18} strokeWidth={1.5} />
          <span>{t('nav_agents')}</span>
        </NavLink>

        {/* SETUP */}
        <div className="nav-group">{t('nav_setup')}</div>
        <NavLink
          to="/scheduling"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="calendar" size={18} strokeWidth={1.5} />
          <span>{t('nav_scheduling')}</span>
        </NavLink>

        <NavLink
          to="/followup"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="message" size={18} strokeWidth={1.5} />
          <span>{t('nav_followup')}</span>
        </NavLink>

        <NavLink
          to="/hubspot"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="activity" size={18} strokeWidth={1.5} />
          <span>{t('nav_hubspot')}</span>
        </NavLink>

        <NavLink
          to="/settings"
          onClick={closeMobileSidebar}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <Icon name="settings" size={18} strokeWidth={1.5} />
          <span>{t('nav_settings')}</span>
        </NavLink>
      </nav>

      <div className="side-foot">
        <div className="avatar">{MOCK_CURRENT_USER.initials}</div>
        <div style={{ flex: 1 }}>
          <div className="who">{MOCK_CURRENT_USER.name}</div>
          <div className="role">{t(MOCK_CURRENT_USER.roleKey)}</div>
        </div>
      </div>
    </aside>
    </>
  );
};
