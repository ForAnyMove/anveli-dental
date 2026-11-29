import React from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icon';

export const Campaigns: React.FC = () => {
  const { t, campaigns, toggleCampaignStatus, setActiveModal } = useApp();

  return (
    <section className="view">
      <div className="view-head">
        <div>
          <h2>{t('c_camp')}</h2>
          <div className="sub">
            · {campaigns.filter((c) => c.status === 'Active').length} {t('active_l')}
          </div>
        </div>
        <button className="btn" onClick={() => setActiveModal('campaign')}>
          <Icon name="plus" size={15} strokeWidth={1.5} />
          <span>{t('new_camp')}</span>
        </button>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>{t('th_campaign')}</th>
              <th>{t('th_flow')}</th>
              <th>{t('th_lang')}</th>
              <th>{t('th_progress')}</th>
              <th>{t('th_answer')}</th>
              <th>{t('th_appt')}</th>
              <th>{t('th_transfer')}</th>
              <th>{t('th_status')}</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => {
              const pct = Math.round((c.called / c.total) * 100);
              return (
                <tr
                  key={c.id}
                  onClick={() => toggleCampaignStatus(c.id)}
                >
                  <td className="strong">{t(c.nameKey)}</td>
                  <td style={{ color: 'var(--text-body)' }}>{t(c.flowKey)}</td>
                  <td>
                    <span className="lang">{c.lang}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="conf-bar" style={{ width: 72, height: 6 }}>
                        <i style={{ width: `${pct}%`, background: 'var(--primary-500)' }} />
                      </div>
                      <span className="tnum" style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                        {c.called.toLocaleString()}/{c.total.toLocaleString()}
                      </span>
                    </div>
                  </td>
                  <td className="tnum strong">{c.ans}</td>
                  <td className="tnum strong" style={{ color: 'var(--primary-500)' }}>{c.appt}</td>
                  <td className="tnum strong" style={{ color: 'var(--ink-blue)' }}>{c.tr}</td>
                  <td>
                    <span className={`tag ${c.status === 'Active' ? 'appt' : 'closed'}`}>
                      {c.status === 'Active' ? t('status_active') : t('status_paused')}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
