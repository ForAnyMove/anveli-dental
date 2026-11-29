import React from 'react';
import { useLocation } from 'react-router-dom';
import { HELP_CONTENT } from '../i18n/translations';
import { useApp } from '../context/AppContext';
import { getViewIdFromPathname } from './Topbar';
import { Icon } from './Icon';

export const HelpDrawer: React.FC = () => {
  const { lang, helpOpen, setHelpOpen } = useApp();
  const location = useLocation();
  const currentView = getViewIdFromPathname(location.pathname);

  const helpMeta = HELP_CONTENT[lang] || HELP_CONTENT.en;
  const currentHelp = helpMeta[currentView] || helpMeta.dashboard;

  return (
    <>
      <div
        className={`drawer-bg ${helpOpen ? 'open' : ''}`}
        onClick={() => setHelpOpen(false)}
      />
      <aside className={`drawer ${helpOpen ? 'open' : ''}`} aria-hidden={!helpOpen}>
        <div className="dr-hd">
          <button
            className="dr-close"
            onClick={() => setHelpOpen(false)}
            aria-label="Close"
          >
            <Icon name="close" size={15} strokeWidth={1.5} />
          </button>
          <div className="who-cell">
            <div className="mini-ava" style={{ width: 40, height: 40 }}>
              <Icon name="help" size={18} strokeWidth={1.5} />
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 800 }}>{currentHelp.t}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{helpMeta._w}</div>
            </div>
          </div>
        </div>

        <div className="dr-b">
          {currentHelp.intro && (
            <div className="help-intro">
              <Icon name="check-circle" size={17} strokeWidth={1.5} />
              <div>{currentHelp.intro}</div>
            </div>
          )}

          {currentHelp.p.map((itemHtml, idx) => (
            <div className="help-item" key={idx}>
              <div className="hdot" />
              <div className="ht" dangerouslySetInnerHTML={{ __html: itemHtml }} />
            </div>
          ))}

          {currentHelp.tip && (
            <div className="help-tip">
              <Icon name="lightbulb" size={16} strokeWidth={1.5} />
              <div>
                <b>{helpMeta._tip}.</b> {currentHelp.tip}
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
