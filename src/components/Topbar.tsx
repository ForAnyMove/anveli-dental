import React from 'react';
import { useLocation } from 'react-router-dom';
import type { Language, ViewId } from '../data/mockData';
import { I18N_MAIN } from '../i18n/translations';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

export function getViewIdFromPathname(pathname: string): ViewId {
  if (pathname.startsWith('/flows/builder')) return 'flowbuilder';
  if (pathname.startsWith('/flows')) return 'flows';
  if (pathname.startsWith('/campaigns')) return 'campaigns';
  if (pathname.startsWith('/segments')) return 'segments';
  if (pathname.startsWith('/calls')) return 'calls';
  if (pathname.startsWith('/quality')) return 'quality';
  if (pathname.startsWith('/agents')) return 'agents';
  if (pathname.startsWith('/scheduling')) return 'scheduling';
  if (pathname.startsWith('/followup')) return 'followup';
  if (pathname.startsWith('/hubspot')) return 'hubspot';
  if (pathname.startsWith('/settings')) return 'settings';
  return 'dashboard';
}

export const Topbar: React.FC = () => {
  const { theme, toggleTheme, lang, setLang, t, setSidebarOpen, setHelpOpen } = useApp();
  const location = useLocation();
  const currentView = getViewIdFromPathname(location.pathname);

  const pageTitleKey = currentView === 'flowbuilder' ? 'nav_flows' : `nav_${currentView}`;
  const pageTitle = t(pageTitleKey);
  const pageSub = I18N_MAIN[lang]?.subs?.[currentView] || '';

  return (
    <header className="topbar">
      <button
        className="icon-btn menu-btn"
        onClick={() => setSidebarOpen((o) => !o)}
        aria-label="Menu"
      >
        <Icon name="menu" size={17} strokeWidth={1.5} />
      </button>
      <div>
        <div className="page-title">{pageTitle}</div>
        {pageSub && <div className="page-sub">{pageSub}</div>}
      </div>
      <div className="top-actions">
        <div className="pill-live">
          <span className="dot" />
          <span>{t('calls_live')}</span>
        </div>

        <button className="help-pill" onClick={() => setHelpOpen(true)}>
          <Icon name="help" size={15} strokeWidth={1.5} />
          <span>{t('help_btn')}</span>
        </button>

        <div className="seg" role="group" aria-label="Interface language">
          {(['en', 'fr', 'ru'] as Language[]).map((l) => (
            <button
              key={l}
              className={lang === l ? 'on' : ''}
              onClick={() => setLang(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          className="icon-btn theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          <Icon name={theme === 'light' ? 'sun' : 'moon'} size={17} strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
};
