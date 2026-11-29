import React from 'react';
import { MOCK_CALL_TRANSCRIPTS, OUTCOME_META } from '../data/mockData';
import type { OutcomeKey } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

export function confColor(c: number): string {
  return c >= 0.85 ? 'var(--accent-green)' : c >= 0.75 ? 'var(--accent-yellow)' : 'var(--accent-coral)';
}

export const OutcomeBadge: React.FC<{ outcome: OutcomeKey }> = ({ outcome }) => {
  const { t } = useApp();
  const meta = OUTCOME_META[outcome];
  return <span className={`tag ${meta.className}`}>{t(meta.labelKey)}</span>;
};

export const CallDetailsDrawer: React.FC = () => {
  const { selectedCall, setSelectedCall, t } = useApp();

  return (
    <>
      <div
        className={`drawer-bg ${selectedCall ? 'open' : ''}`}
        onClick={() => setSelectedCall(null)}
      />
      <aside className={`drawer ${selectedCall ? 'open' : ''}`} aria-hidden={!selectedCall}>
        {selectedCall && (
          <>
            <div className="dr-hd">
              <button
                className="dr-close"
                onClick={() => setSelectedCall(null)}
                aria-label="Close"
              >
                <Icon name="close" size={15} strokeWidth={1.5} />
              </button>
              <div className="who-cell">
                <div className="mini-ava" style={{ width: 42, height: 42, borderRadius: 12, fontSize: 14 }}>
                  {selectedCall.in}
                </div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 800 }}>{selectedCall.n}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {t(selectedCall.segKey)} · <span className="lang">{selectedCall.lang}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="dr-b">
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <OutcomeBadge outcome={selectedCall.out} />
                {selectedCall.flag && (
                  <span className="tag flag">
                    <Icon name="flag" size={12} strokeWidth={1.5} />
                    <span>{t('flag_medical_full').replace('⚑ ', '')}</span>
                  </span>
                )}
              </div>

              <div className="summary-box">
                <Icon name="sparkle" size={16} strokeWidth={1.5} />
                <div>
                  <b>{t('dr_ai_summary_title')}</b>{' '}
                  {selectedCall.lang === 'FR'
                    ? t('dr_ai_summary_fr')
                    : t('dr_ai_summary_en')}
                </div>
              </div>

              <div
                style={{
                  margin: '18px 0 6px',
                  fontSize: 11,
                  fontWeight: 700,
                  color: 'var(--text-secondary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                {t('dr_details')}
              </div>

              <div className="dr-row">
                <span className="k">{t('th_flow')}</span>
                <span className="v">{t(selectedCall.flowKey)}</span>
              </div>
              <div className="dr-row">
                <span className="k">{t('dr_treatment_interest')}</span>
                <span className="v">{t(selectedCall.interestKey)}</span>
              </div>
              <div className="dr-row">
                <span className="k">{t('th_duration')}</span>
                <span className="v tnum">{selectedCall.dur}</span>
              </div>
              <div className="dr-row">
                <span className="k">{t('th_outcome')}</span>
                <span className="v">{t(OUTCOME_META[selectedCall.out].labelKey)}</span>
              </div>
              <div className="dr-row">
                <span className="k">{t('dr_ai_confidence')}</span>
                <span className="v tnum" style={{ color: confColor(selectedCall.conf) }}>
                  {Math.round(selectedCall.conf * 100)}%
                </span>
              </div>
              <div className="dr-row">
                <span className="k">{t('dr_hubspot')}</span>
                <span className="v" style={{ color: 'var(--ink-green)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Icon name="check" size={13} strokeWidth={1.5} />
                  <span>{t('dr_synced').replace('✓ ', '')}</span>
                </span>
              </div>

              <div
                style={{
                  margin: '18px 0 8px',
                  fontSize: 11,
                  fontWeight: 700,
                  color: 'var(--text-secondary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                {t('dr_transcript')}
              </div>

              <div className="dr-tr">
                {MOCK_CALL_TRANSCRIPTS[selectedCall.lang === 'FR' ? 'fr' : 'en'].map(
                  (line, idx) => (
                    <div key={idx} className={`tl ${line[0] === 'ai' ? 'ai' : ''}`}>
                      <div className="tw">
                        {line[0] === 'ai' ? t('dr_ai_agent') : selectedCall.n.split(' ')[0].toUpperCase()}
                      </div>
                      <div className="tt">{line[1]}</div>
                    </div>
                  )
                )}
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
};
