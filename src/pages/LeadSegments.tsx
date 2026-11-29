import React from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icon';

export const LeadSegments: React.FC = () => {
  const { t, segments, setActiveModal } = useApp();
  const maxSegCount = Math.max(...segments.map((s) => s.count));

  return (
    <section className="view">
      <div className="view-head">
        <div>
          <h2>{t('c_seg_t')}</h2>
          <div className="sub">{t('c_seg_s')}</div>
        </div>
        <button className="btn" onClick={() => setActiveModal('segment')}>
          <Icon name="plus" size={15} strokeWidth={1.5} />
          <span>{t('new_seg')}</span>
        </button>
      </div>

      <div className="seg-grid">
        {segments.map((s) => (
          <div className="segcard" key={s.id}>
            <div className="st">
              <div className="seg-ic" style={{ background: s.wash, color: s.color }}>
                <Icon name={s.icon} size={17} strokeWidth={1.5} />
              </div>
              <div>
                <h4>{t(s.nameKey)}</h4>
                <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {t(s.descKey)}
                </div>
              </div>
            </div>
            <div className="seg-count tnum">
              {s.count.toLocaleString()} <small>{t('leads_unit')}</small>
            </div>
            <div className="segbar">
              <i
                style={{
                  width: `${Math.round((s.count / maxSegCount) * 100)}%`,
                  background: s.color,
                }}
              />
            </div>
            <div className="seg-stat">
              <span>{t('conv_to_appt')}</span>
              <b style={{ color: s.cd }}>{s.conv}</b>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
