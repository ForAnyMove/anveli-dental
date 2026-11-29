import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { FlowRecord } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icon';

export const ConversationFlows: React.FC = () => {
  const { t, flows, setBuilderTitleKey } = useApp();
  const navigate = useNavigate();

  const openFlowInBuilder = (nameKey: string) => {
    setBuilderTitleKey(nameKey);
    navigate(`/flows/builder?flow=${encodeURIComponent(nameKey)}`);
  };

  const renderFlowCard = (f: FlowRecord) => (
    <div className="flowcard" key={f.id} onClick={() => openFlowInBuilder(f.nameKey)}>
      <div className="flow-hd">
        <div>
          <h4>{t(f.nameKey)}</h4>
          <div className="fdesc">{t(f.descKey)}</div>
        </div>
        <span className={`ver ${f.win ? 'win' : 'a'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          {f.win && <Icon name="star" size={11} strokeWidth={1.5} />}
          <span>{f.win ? t(f.verKey).replace('★ ', '') : t(f.verKey)}</span>
        </span>
      </div>
      <div className="flow-mets">
        <div className="flow-met">
          <div className="m-l">{t('th_calls')}</div>
          <div className="m-v tnum">{f.calls.toLocaleString()}</div>
        </div>
        <div className="flow-met">
          <div className="m-l">{t('th_answer')}</div>
          <div className="m-v tnum">{f.ans}</div>
        </div>
        <div className="flow-met">
          <div className="m-l">{t('th_appt')}</div>
          <div className="m-v tnum" style={{ color: 'var(--primary-500)' }}>{f.appt}</div>
        </div>
      </div>
      <div className="flow-foot">
        <Icon name="bar-chart" size={14} strokeWidth={1.5} />
        <span>{f.win ? t('flow_leading') : t('flow_running')}</span>
      </div>
    </div>
  );

  return (
    <section className="view">
      <div className="view-head">
        <div>
          <h2>{t('c_flow_t')}</h2>
          <div className="sub">{t('c_flow_s')}</div>
        </div>
        <button className="btn" onClick={() => openFlowInBuilder('new_flow')}>
          <Icon name="plus" size={15} strokeWidth={1.5} />
          <span>{t('new_flow')}</span>
        </button>
      </div>

      <div className="hd-line">{t('reactivation')}</div>
      <div className="flow-grid">
        {flows.filter((f) => f.group === 'reactivation').map(renderFlowCard)}
      </div>

      <div className="hd-line">{t('other_flows')}</div>
      <div className="flow-grid">
        {flows.filter((f) => f.group === 'other').map(renderFlowCard)}
      </div>
    </section>
  );
};
