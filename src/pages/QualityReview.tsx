import React from 'react';
import { useApp } from '../context/AppContext';
import { confColor, OutcomeBadge } from '../components/CallDetailsDrawer';
import { Icon } from '../components/Icon';

export const QualityReview: React.FC = () => {
  const { t, calls, setSelectedCall } = useApp();
  const flaggedCalls = calls.filter((c) => c.flag || c.conf < 0.75);

  return (
    <section className="view">
      <div className="view-head">
        <div>
          <h2>{t('c_review')}</h2>
          <div className="sub">· 14 {t('pending_l')}</div>
        </div>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>{t('th_patient')}</th>
              <th>{t('th_lang')}</th>
              <th>{t('th_flow')}</th>
              <th>{t('th_duration')}</th>
              <th>{t('th_outcome')}</th>
              <th>{t('th_confidence')}</th>
              <th>{t('th_time')}</th>
            </tr>
          </thead>
          <tbody>
            {flaggedCalls.map((c) => (
              <tr key={c.id} onClick={() => setSelectedCall(c)}>
                <td>
                  <div className="who-cell">
                    <div className="mini-ava">{c.in}</div>
                    <div>
                      <div className="strong">{c.n}</div>
                      <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                        {t(c.segKey)}
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="lang">{c.lang}</span>
                </td>
                <td style={{ color: 'var(--text-body)' }}>{t(c.flowKey)}</td>
                <td className="tnum" style={{ color: 'var(--text-secondary)' }}>{c.dur}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <OutcomeBadge outcome={c.out} />
                    {c.flag && (
                      <span className="tag flag">
                        <Icon name="flag" size={12} strokeWidth={1.5} />
                        <span>{t('flag_medical').replace('⚑ ', '')}</span>
                      </span>
                    )}
                  </div>
                </td>
                <td>
                  <div className="conf">
                    <div className="conf-bar">
                      <i
                        style={{
                          width: `${Math.round(c.conf * 100)}%`,
                          background: confColor(c.conf),
                        }}
                      />
                    </div>
                    <span
                      className="tnum"
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 700,
                        color: confColor(c.conf),
                      }}
                    >
                      {Math.round(c.conf * 100)}
                    </span>
                  </div>
                </td>
                <td className="tnum" style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
                  {c.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
