import React, { useState } from 'react';
import type { CampaignRecord, SegmentCondition, SegmentRecord } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { GlassSelect } from './GlassSelect';
import { Icon } from './Icon';

export const CreationModals: React.FC = () => {
  const { activeModal, setActiveModal, t, addCampaign, addSegment, showToast } = useApp();

  /* New Campaign Form State */
  const [newCampName, setNewCampName] = useState('');
  const [newCampSeg, setNewCampSeg] = useState('seg_inactive_title');
  const [newCampFlow, setNewCampFlow] = useState('fl_react_b');
  const [newCampLang, setNewCampLang] = useState<'FR' | 'EN' | 'FR/EN'>('FR');
  const [newCampHours, setNewCampHours] = useState('opt_hours_1');
  const [newCampRetry, setNewCampRetry] = useState('opt_retry_3');
  const [newCampMax, setNewCampMax] = useState(600);

  /* New Segment Form State */
  const [newSegName, setNewSegName] = useState('');
  const [newSegDesc, setNewSegDesc] = useState('');
  const [newSegPrio, setNewSegPrio] = useState<'prio_low' | 'prio_med' | 'prio_high'>('prio_med');
  const [newSegFlow, setNewSegFlow] = useState('fl_react_b_best');
  const [newSegLimit, setNewSegLimit] = useState(300);
  const [newSegConds, setNewSegConds] = useState<SegmentCondition[]>([
    { id: 'c1', fieldKey: 'cf_lead_status', opKey: 'co_is', valKey: 'cv_inactive' },
    { id: 'c2', fieldKey: 'cf_last_contact', opKey: 'co_before', valKey: 'cv_90d' },
  ]);

  const handleCreateCampaign = () => {
    const name = newCampName.trim() || 'camp_fr_inactive';
    const newCamp: CampaignRecord = {
      id: `camp-${Date.now()}`,
      nameKey: name,
      flowKey: newCampFlow,
      lang: newCampLang,
      status: 'Active',
      called: 0,
      total: newCampMax,
      ans: '0%',
      appt: '0%',
      tr: '0%',
    };
    addCampaign(newCamp);
    setNewCampName('');
    setActiveModal(null);
    showToast(t('save_camp'));
  };

  const handleCreateSegment = () => {
    const name = newSegName.trim() || 'seg_new_title';
    const desc = newSegDesc.trim() || 'seg_new_desc';
    const newSeg: SegmentRecord = {
      id: `seg-${Date.now()}`,
      nameKey: name,
      descKey: desc,
      count: 3680,
      conv: '15%',
      color: 'var(--primary-500)',
      wash: 'var(--primary-100)',
      cd: 'var(--primary-500)',
      icon: 'plus',
    };
    addSegment(newSeg);
    setNewSegName('');
    setNewSegDesc('');
    setActiveModal(null);
    showToast(t('save_seg'));
  };

  return (
    <div
      className={`modal-bg ${activeModal ? 'open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) setActiveModal(null);
      }}
    >
      <div className="modal" role="dialog" aria-modal="true">
        {activeModal === 'campaign' && (
          <>
            <div className="modal-hd">
              <div className="mi">
                <Icon name="megaphone" size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h3>{t('m_camp_t')}</h3>
                <div className="msub">{t('m_camp_s')}</div>
              </div>
              <button className="x" onClick={() => setActiveModal(null)}>
                <Icon name="close" size={15} strokeWidth={1.5} />
              </button>
            </div>

            <div className="modal-b">
              <div className="field">
                <label>{t('f_name')}</label>
                <input
                  className="inp"
                  placeholder={t('f_ph_camp')}
                  value={newCampName}
                  onChange={(e) => setNewCampName(e.target.value)}
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label>{t('f_seg')}</label>
                  <GlassSelect
                    value={newCampSeg}
                    onChange={setNewCampSeg}
                    ariaLabel={t('f_seg')}
                    options={[
                      { value: 'seg_inactive_title', label: `${t('seg_inactive_title')} (3,680)` },
                      { value: 'seg_new_title', label: `${t('seg_new_title')} (1,420)` },
                      { value: 'seg_noshow_title', label: `${t('seg_noshow_title')} (2,140)` },
                      { value: 'seg_30d_title', label: `${t('seg_30d_title')} (1,760)` },
                      { value: 'seg_info_title', label: `${t('seg_info_title')} (980)` },
                    ]}
                  />
                </div>
                <div className="field">
                  <label>{t('f_flow')}</label>
                  <GlassSelect
                    value={newCampFlow}
                    onChange={setNewCampFlow}
                    ariaLabel={t('f_flow')}
                    options={[
                      { value: 'fl_react_b', label: t('fl_react_b_best') },
                      { value: 'fl_react_a_full', label: t('fl_react_a_full') },
                      { value: 'fl_new_lead', label: t('fl_new_lead') },
                      { value: 'fl_noshow', label: t('fl_noshow') },
                    ]}
                  />
                </div>
              </div>

              <div className="field">
                <label>{t('f_lang')}</label>
                <div className="chips">
                  <span
                    className={`chip ${newCampLang === 'FR' ? 'on' : ''}`}
                    onClick={() => setNewCampLang('FR')}
                  >
                    FR Français
                  </span>
                  <span
                    className={`chip ${newCampLang === 'EN' ? 'on' : ''}`}
                    onClick={() => setNewCampLang('EN')}
                  >
                    GB English
                  </span>
                  <span
                    className={`chip ${newCampLang === 'FR/EN' ? 'on' : ''}`}
                    onClick={() => setNewCampLang('FR/EN')}
                  >
                    FR + EN
                  </span>
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label>{t('f_hours')}</label>
                  <GlassSelect
                    value={newCampHours}
                    onChange={setNewCampHours}
                    ariaLabel={t('f_hours')}
                    options={[
                      { value: 'opt_hours_1', label: t('opt_hours_1') },
                      { value: 'opt_hours_2', label: t('opt_hours_2') },
                      { value: 'opt_hours_custom', label: t('opt_hours_custom') },
                    ]}
                  />
                </div>
                <div className="field">
                  <label>{t('f_max')}</label>
                  <input
                    className="inp"
                    type="number"
                    value={newCampMax}
                    onChange={(e) => setNewCampMax(Number(e.target.value) || 600)}
                  />
                </div>
              </div>

              <div className="field" style={{ marginBottom: 0 }}>
                <label>{t('f_retry')}</label>
                <GlassSelect
                  value={newCampRetry}
                  onChange={setNewCampRetry}
                  ariaLabel={t('f_retry')}
                  options={[
                    { value: 'opt_retry_3', label: t('opt_retry_3') },
                    { value: 'opt_retry_2', label: t('opt_retry_2') },
                    { value: 'opt_retry_1', label: t('opt_retry_1') },
                  ]}
                />
                <div className="hint">{t('m_retry_hint')}</div>
              </div>
            </div>

            <div className="modal-foot">
              <span className="note">{t('m_draft_note')}</span>
              <button className="btn ghost" onClick={() => setActiveModal(null)}>
                {t('cancel')}
              </button>
              <button className="btn" onClick={handleCreateCampaign}>
                {t('create')}
              </button>
            </div>
          </>
        )}

        {activeModal === 'segment' && (
          <>
            <div className="modal-hd">
              <div className="mi">
                <Icon name="pie-chart" size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h3>{t('m_seg_t')}</h3>
                <div className="msub">{t('m_seg_s')}</div>
              </div>
              <button className="x" onClick={() => setActiveModal(null)}>
                <Icon name="close" size={15} strokeWidth={1.5} />
              </button>
            </div>

            <div className="modal-b">
              <div className="field">
                <label>{t('s_name')}</label>
                <input
                  className="inp"
                  placeholder={t('s_ph_name')}
                  value={newSegName}
                  onChange={(e) => setNewSegName(e.target.value)}
                />
              </div>
              <div className="field">
                <label>{t('s_desc')}</label>
                <input
                  className="inp"
                  placeholder={t('s_ph_desc')}
                  value={newSegDesc}
                  onChange={(e) => setNewSegDesc(e.target.value)}
                />
              </div>

              <div className="field">
                <label>{t('s_cond')}</label>
                {newSegConds.map((cond) => (
                  <div className="cond" key={cond.id}>
                    <GlassSelect
                      value={cond.fieldKey}
                      onChange={(val) =>
                        setNewSegConds((prev) =>
                          prev.map((c) => (c.id === cond.id ? { ...c, fieldKey: val } : c))
                        )
                      }
                      options={[
                        { value: 'cf_lead_status', label: t('cf_lead_status') },
                        { value: 'cf_last_contact', label: t('cf_last_contact') },
                        { value: 'cf_country', label: t('cf_country') },
                        { value: 'cf_deal_stage', label: t('cf_deal_stage') },
                      ]}
                    />
                    <GlassSelect
                      value={cond.opKey}
                      onChange={(val) =>
                        setNewSegConds((prev) =>
                          prev.map((c) => (c.id === cond.id ? { ...c, opKey: val } : c))
                        )
                      }
                      options={[
                        { value: 'co_is', label: t('co_is') },
                        { value: 'co_is_not', label: t('co_is_not') },
                        { value: 'co_before', label: t('co_before') },
                        { value: 'co_after', label: t('co_after') },
                      ]}
                    />
                    <GlassSelect
                      value={cond.valKey}
                      onChange={(val) =>
                        setNewSegConds((prev) =>
                          prev.map((c) => (c.id === cond.id ? { ...c, valKey: val } : c))
                        )
                      }
                      options={[
                        { value: 'cv_inactive', label: t('cv_inactive') },
                        { value: 'cv_new', label: t('cv_new') },
                        { value: 'cv_qualified', label: t('cv_qualified') },
                        { value: 'cv_90d', label: t('cv_90d') },
                        { value: 'cv_30d', label: t('cv_30d') },
                        { value: 'cv_6m', label: t('cv_6m') },
                      ]}
                    />
                    <button
                      className="x"
                      onClick={() =>
                        setNewSegConds((prev) =>
                          prev.length > 1 ? prev.filter((c) => c.id !== cond.id) : prev
                        )
                      }
                      aria-label="Remove condition"
                    >
                      <Icon name="close" size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                ))}
                <button
                  className="addcond"
                  onClick={() =>
                    setNewSegConds((prev) => [
                      ...prev,
                      { id: `c-${Date.now()}`, fieldKey: 'cf_country', opKey: 'co_is', valKey: 'cv_qualified' },
                    ])
                  }
                >
                  <Icon name="plus" size={14} strokeWidth={1.5} />
                  <span>{t('add_cond')}</span>
                </button>
              </div>

              <div className="field-row">
                <div className="field">
                  <label>{t('s_prio')}</label>
                  <div className="chips">
                    {(['prio_low', 'prio_med', 'prio_high'] as const).map((p) => (
                      <span
                        key={p}
                        className={`chip ${newSegPrio === p ? 'on' : ''}`}
                        onClick={() => setNewSegPrio(p)}
                      >
                        {t(p)}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <label>{t('s_limit')}</label>
                  <input
                    className="inp"
                    type="number"
                    value={newSegLimit}
                    onChange={(e) => setNewSegLimit(Number(e.target.value) || 300)}
                  />
                </div>
              </div>

              <div className="field" style={{ marginBottom: 0 }}>
                <label>{t('s_flow')}</label>
                <GlassSelect
                  value={newSegFlow}
                  onChange={setNewSegFlow}
                  ariaLabel={t('s_flow')}
                  options={[
                    { value: 'fl_react_b_best', label: t('fl_react_b_best') },
                    { value: 'fl_noshow', label: t('fl_noshow') },
                    { value: 'fl_info_full', label: t('fl_info_full') },
                  ]}
                />
              </div>
            </div>

            <div className="modal-foot">
              <span className="note">{t('m_seg_est')}</span>
              <button className="btn ghost" onClick={() => setActiveModal(null)}>
                {t('cancel')}
              </button>
              <button className="btn" onClick={handleCreateSegment}>
                {t('create')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
