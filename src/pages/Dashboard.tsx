import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MOCK_DASHBOARD_KPIS,
  MOCK_FUNNEL,
  MOCK_LIVE_CALL,
} from '../data/mockData';
import { useApp } from '../context/AppContext';
import { CallVolumeChart } from '../components/CallVolumeChart';
import { OutcomeBadge } from '../components/CallDetailsDrawer';
import { Icon } from '../components/Icon';

const WAVE_BARS = Array.from({ length: 40 }, (_, i) => ({
  delay: `${(i * 0.045).toFixed(3)}s`,
  duration: `${(0.85 + ((i * 7) % 10) * 0.065).toFixed(2)}s`,
}));

export const Dashboard: React.FC = () => {
  const { t, calls, setSelectedCall, showToast } = useApp();
  const navigate = useNavigate();

  const [liveLines, setLiveLines] = useState<[string, string][]>(MOCK_LIVE_CALL.script.slice(0, 3));
  const liveIdxRef = useRef<number>(3);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextLine = MOCK_LIVE_CALL.script[liveIdxRef.current % MOCK_LIVE_CALL.script.length];
      liveIdxRef.current += 1;
      setLiveLines((prev) => [...prev.slice(-2), nextLine]);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const maxFunnelCount = MOCK_FUNNEL[0].count;

  return (
    <section className="view">
      <div className="hero">
        {/* Live Call Hero Card */}
        <div className="livecall">
          <Icon name="agent-headset" size={118} strokeWidth={1.2} className="lc-watermark" />

          <div className="lc-top">
            <div className="lc-ava">{MOCK_LIVE_CALL.initials}</div>
            <div>
              <div className="lc-name">{MOCK_LIVE_CALL.patientName}</div>
              <div className="lc-meta">{t(MOCK_LIVE_CALL.metaKey)}</div>
            </div>
            <div className="lc-flag">
              <Icon name="phone" size={13} strokeWidth={1.5} />
              <span>{t('fr_call')} · {MOCK_LIVE_CALL.duration}</span>
            </div>
          </div>

          <div className="wave" aria-hidden="true">
            {WAVE_BARS.map((b, idx) => (
              <i
                key={idx}
                style={{ animationDelay: b.delay, animationDuration: b.duration }}
              />
            ))}
          </div>

          <div className="lc-inner">
            <div className="transcript">
              {liveLines.map((l, idx) => (
                <div key={`${idx}-${l[1]}`} className={`t-line ${l[0] === 'ai' ? 't-ai' : 't-pt'}`}>
                  <div className="t-who">{l[0] === 'ai' ? 'AI · FR' : 'CLAIRE'}</div>
                  <div className="t-txt">{l[1]}</div>
                </div>
              ))}
            </div>

            <div className="lc-actions">
              <button
                className="lc-btn primary"
                onClick={() => showToast(t('toast_transferred'))}
              >
                <Icon name="transfer" size={15} strokeWidth={1.5} />
                <span>{t('transfer_now')}</span>
              </button>
              <button
                className="lc-btn"
                onClick={() => showToast(t('toast_listening'))}
              >
                <Icon name="volume" size={15} strokeWidth={1.5} />
                <span>{t('listen')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2x2 KPIs */}
        <div className="kpis">
          <div className="kpi">
            <div className="ic" style={{ background: 'var(--primary-100)', color: 'var(--primary-500)' }}>
              <Icon name="phone" size={17} strokeWidth={1.5} />
            </div>
            <div>
              <div className="lab">{t('k_calls')}</div>
              <div className="val tnum">{MOCK_DASHBOARD_KPIS.callsToday.value}</div>
              <div className="chg">
                <Icon name="arrow-up" size={11} strokeWidth={2} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 2 }} />
                {MOCK_DASHBOARD_KPIS.callsToday.change} <span>{t('vs_yest')}</span>
              </div>
            </div>
          </div>

          <div className="kpi">
            <div className="ic" style={{ background: 'var(--tint-coral)', color: 'var(--accent-coral)' }}>
              <Icon name="calendar-check" size={17} strokeWidth={1.5} />
            </div>
            <div>
              <div className="lab">{t('k_appt')}</div>
              <div className="val tnum">{MOCK_DASHBOARD_KPIS.appointments.value}</div>
              <div className="chg">
                <Icon name="arrow-up" size={11} strokeWidth={2} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 2 }} />
                {MOCK_DASHBOARD_KPIS.appointments.change} <span>{t('today')}</span>
              </div>
            </div>
          </div>

          <div className="kpi">
            <div className="ic" style={{ background: 'var(--tint-green)', color: 'var(--ink-green)' }}>
              <Icon name="transfer" size={17} strokeWidth={1.5} />
            </div>
            <div>
              <div className="lab">{t('k_transfer')}</div>
              <div className="val tnum">{MOCK_DASHBOARD_KPIS.liveTransfers.value}</div>
              <div className="chg">
                <Icon name="arrow-up" size={11} strokeWidth={2} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 2 }} />
                {MOCK_DASHBOARD_KPIS.liveTransfers.change} <span>{t('today2')}</span>
              </div>
            </div>
          </div>

          <div className="kpi">
            <div className="ic" style={{ background: 'var(--tint-yellow)', color: 'var(--accent-yellow)' }}>
              <Icon name="pie-chart" size={17} strokeWidth={1.5} />
            </div>
            <div>
              <div className="lab">{t('k_answer')}</div>
              <div className="val tnum">{MOCK_DASHBOARD_KPIS.answerRate.value}</div>
              <div className="chg">
                <Icon name="arrow-up" size={11} strokeWidth={2} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 2 }} />
                {MOCK_DASHBOARD_KPIS.answerRate.change} <span>{t('wk')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Volume Chart & Conversion Funnel */}
      <div className="dash-mid">
        <div className="dash-col">
          <div className="sec-head">
            <div>
              <h3>{t('c_volume')}</h3>
              <div className="sub">{t('last7')}</div>
            </div>
          </div>
          <div className="card">
            <div className="card-b">
              <CallVolumeChart />
            </div>
          </div>
        </div>

        <div className="dash-col">
          <div className="sec-head">
            <div>
              <h3>{t('c_funnel')}</h3>
              <div className="sub" style={{ visibility: 'hidden' }}>spacer</div>
            </div>
          </div>
          <div className="card">
            <div className="card-b" style={{ padding: '22px 20px' }}>
              {MOCK_FUNNEL.map((f) => {
                const pct = Math.round((f.count / maxFunnelCount) * 100);
                const barWidth = Math.max(12, pct);
                const showInside = pct >= 40;
                return (
                  <div className="funnel-row" key={f.labelKey}>
                    <div className="fl">{t(f.labelKey)}</div>
                    <div className="funnel-bar">
                      <div
                        className="funnel-fill"
                        style={{ width: `${barWidth}%`, background: f.colorVar }}
                      >
                        {showInside ? f.count.toLocaleString() : ''}
                      </div>
                      {!showInside && (
                        <span className="funnel-out-val tnum">{f.count.toLocaleString()}</span>
                      )}
                    </div>
                    <div className="fp tnum">{pct}%</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Calls Table */}
      <div>
        <div className="sec-head">
          <h3>{t('c_recent')}</h3>
          <a className="more" onClick={() => navigate('/calls')}>
            {t('view_all')}
          </a>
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
                <th>{t('th_time')}</th>
              </tr>
            </thead>
            <tbody>
              {calls.slice(0, 6).map((c) => (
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
                  <td className="tnum" style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
                    {c.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
