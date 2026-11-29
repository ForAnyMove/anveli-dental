import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GlassSelect } from '../components/GlassSelect';
import { Icon } from '../components/Icon';

export const FlowBuilder: React.FC = () => {
  const {
    t,
    builderTitleKey,
    builderSteps,
    setBuilderSteps,
    builderObjections,
    setBuilderObjections,
    showToast,
  } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const flowParam = searchParams.get('flow');

  const [builderGoal, setBuilderGoal] = useState<string>('fb_goal_react');
  const [builderSegment, setBuilderSegment] = useState<string>('seg_inactive_title');
  const [builderLang, setBuilderLang] = useState<'FR' | 'EN'>('FR');
  const [builderVer, setBuilderVer] = useState<'A' | 'B' | 'C'>('B');

  const activeTitleKey = flowParam || builderTitleKey;
  const displayTitle = t(activeTitleKey);

  return (
    <section className="view">
      <div className="view-head">
        <button className="btn ghost" onClick={() => navigate('/flows')}>
          <Icon name="arrow-left" size={15} strokeWidth={1.5} />
          <span>{t('back')}</span>
        </button>
        <div style={{ flex: 1 }}>
          <h2>{displayTitle}</h2>
          <div className="sub">{t('fb_sub')}</div>
        </div>
        <button
          className="btn ghost"
          onClick={() => showToast(t('toast_simulating'))}
        >
          <Icon name="volume" size={15} strokeWidth={1.5} />
          <span>{t('preview')}</span>
        </button>
        <button
          className="btn"
          onClick={() => showToast(t('toast_flow_saved'))}
        >
          <Icon name="check" size={15} strokeWidth={1.5} />
          <span>{t('save_flow')}</span>
        </button>
      </div>

      <div className="builder">
        <div className="b-side">
          <h4>{t('fb_settings')}</h4>
          <div className="field">
            <label>{t('fb_goal')}</label>
            <GlassSelect
              value={builderGoal}
              onChange={setBuilderGoal}
              ariaLabel={t('fb_goal')}
              options={[
                { value: 'fb_goal_react', label: t('fb_goal_react') },
                { value: 'fb_goal_qualify', label: t('fb_goal_qualify') },
                { value: 'fb_goal_noshow', label: t('fb_goal_noshow') },
              ]}
            />
          </div>
          <div className="field">
            <label>{t('fb_segment')}</label>
            <GlassSelect
              value={builderSegment}
              onChange={setBuilderSegment}
              ariaLabel={t('fb_segment')}
              options={[
                { value: 'seg_inactive_title', label: t('seg_inactive_title') },
                { value: 'seg_new_title', label: t('seg_new_title') },
                { value: 'seg_short_noshow', label: t('seg_short_noshow') },
              ]}
            />
          </div>
          <div className="field">
            <label>{t('fb_language')}</label>
            <div className="chips">
              {(['FR', 'EN'] as const).map((l) => (
                <span
                  key={l}
                  className={`chip ${builderLang === l ? 'on' : ''}`}
                  onClick={() => setBuilderLang(l)}
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
          <div className="field">
            <label>{t('fb_version')}</label>
            <div className="chips">
              {(['A', 'B', 'C'] as const).map((v) => (
                <span
                  key={v}
                  className={`chip ${builderVer === v ? 'on' : ''}`}
                  onClick={() => setBuilderVer(v)}
                >
                  {v}
                </span>
              ))}
            </div>
            <div className="hint">{t('fb_ver_hint')}</div>
          </div>
          <div className="field" style={{ marginBottom: 0 }}>
            <label>{t('fb_safety')}</label>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600, fontSize: '12.5px', color: 'var(--text-body)', marginBottom: 7 }}>
              <input type="checkbox" defaultChecked style={{ accentColor: 'var(--primary-500)' }} /> {t('fb_safe_prices')}
            </label>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600, fontSize: '12.5px', color: 'var(--text-body)', marginBottom: 7 }}>
              <input type="checkbox" defaultChecked style={{ accentColor: 'var(--primary-500)' }} /> {t('fb_safe_diag')}
            </label>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600, fontSize: '12.5px', color: 'var(--text-body)' }}>
              <input type="checkbox" defaultChecked style={{ accentColor: 'var(--primary-500)' }} /> {t('fb_safe_esc')}
            </label>
          </div>
        </div>

        <div className="b-canvas">
          {builderSteps.map((s, i) => (
            <div className="bstep" key={s.id}>
              <div className="bstep-hd">
                <div className="bstep-num" style={{ background: s.c }}>{i + 1}</div>
                <div className="bstep-t">{t(s.titleKey)}</div>
                <span className="bstep-tag">{t(s.tagKey)}</span>
                <span className="drag">
                  <Icon name="grip" size={16} strokeWidth={1.5} />
                </span>
              </div>

              {s.decision ? (
                <div className="branch">
                  <div className="b-yes">
                    <div className="lbl">{t('br_if_interested')}</div>
                    {t('br_if_interested_d')}
                  </div>
                  <div className="b-no">
                    <div className="lbl">{t('br_if_not')}</div>
                    {t('br_if_not_d')}
                  </div>
                </div>
              ) : (
                <textarea
                  className="inp"
                  value={s.msg}
                  rows={2}
                  onChange={(e) =>
                    setBuilderSteps((prev) =>
                      prev.map((step) =>
                        step.id === s.id ? { ...step, msg: e.target.value } : step
                      )
                    )
                  }
                />
              )}

              {s.branch && (
                <div className="branch">
                  <div className="b-yes">
                    <div className="lbl">{t('br_yes')}</div>
                    {t('br_yes_d')}
                  </div>
                  <div className="b-no">
                    <div className="lbl">{t('br_no')}</div>
                    {t('br_no_d')}
                  </div>
                </div>
              )}
            </div>
          ))}

          <button
            className="add-step"
            onClick={() =>
              setBuilderSteps((prev) => [
                ...prev,
                {
                  id: `s-${Date.now()}`,
                  titleKey: 'st_followup',
                  tagKey: 'tag_question',
                  c: 'var(--primary-500)',
                  msg: 'Avez-vous d\u2019autres questions avant de fixer le rendez-vous\u00a0?',
                },
              ])
            }
          >
            <Icon name="plus" size={16} strokeWidth={1.5} />
          </button>

          <div style={{ marginTop: 8 }}>
            <div className="hd-line" style={{ marginTop: 0 }}>{t('fb_objections')}</div>
            <div className="card" style={{ padding: 16 }}>
              {builderObjections.map((obj) => (
                <div className="obj-row" key={obj.id}>
                  <input
                    className="inp"
                    value={obj.trigger}
                    onChange={(e) =>
                      setBuilderObjections((prev) =>
                        prev.map((o) =>
                          o.id === obj.id ? { ...o, trigger: e.target.value } : o
                        )
                      )
                    }
                  />
                  <textarea
                    className="inp"
                    rows={2}
                    value={obj.response}
                    onChange={(e) =>
                      setBuilderObjections((prev) =>
                        prev.map((o) =>
                          o.id === obj.id ? { ...o, response: e.target.value } : o
                        )
                      )
                    }
                  />
                </div>
              ))}
              <button
                className="addcond"
                onClick={() =>
                  setBuilderObjections((prev) => [
                    ...prev,
                    {
                      id: `obj-${Date.now()}`,
                      trigger: '“Is it painful?”',
                      response: 'Nos interventions sont réalisées sous anesthésie locale avec un protocole sans douleur.',
                    },
                  ])
                }
              >
                <Icon name="plus" size={14} strokeWidth={1.5} />
                <span>{t('fb_add_objection')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
