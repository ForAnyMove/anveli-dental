import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_MESSAGE_TEMPLATES } from '../data/mockData';
import type { ChannelKey } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icon';

export const FollowUpMessages: React.FC = () => {
  const { t, convos, setConvos } = useApp();
  const navigate = useNavigate();

  const [activeConvIdx, setActiveConvIdx] = useState<number>(0);
  const [mobileShowThread, setMobileShowThread] = useState<boolean>(false);
  const [activeChan, setActiveChan] = useState<ChannelKey>('wa');
  const [convSearch, setConvSearch] = useState<string>('');
  const [composerText, setComposerText] = useState<string>('');
  const [tmplMenuOpen, setTmplMenuOpen] = useState<boolean>(false);
  const threadBodyRef = useRef<HTMLDivElement | null>(null);

  const activeConv = convos[activeConvIdx] || convos[0];

  const selectConversation = (idx: number) => {
    setActiveConvIdx(idx);
    setActiveChan(convos[idx].ch);
    setMobileShowThread(true);
    setConvos((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, unread: 0 } : item))
    );
    setTimeout(() => {
      if (threadBodyRef.current) {
        threadBodyRef.current.scrollTop = threadBodyRef.current.scrollHeight;
      }
    }, 20);
  };

  const sendMessage = () => {
    const v = composerText.trim();
    if (!v) return;
    const now = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    setConvos((prev) =>
      prev.map((c, idx) =>
        idx === activeConvIdx
          ? {
              ...c,
              ch: activeChan,
              last: v,
              time: 'now',
              msgs: [...c.msgs, { sender: 'out', text: v, time: now }],
            }
          : c
      )
    );
    setComposerText('');
    setTimeout(() => {
      if (threadBodyRef.current) {
        threadBodyRef.current.scrollTop = threadBodyRef.current.scrollHeight;
      }
    }, 20);
  };

  const filteredConvos = convos
    .map((c, index) => ({ c, index }))
    .filter(
      ({ c }) =>
        c.n.toLowerCase().includes(convSearch.toLowerCase()) ||
        c.last.toLowerCase().includes(convSearch.toLowerCase())
    );

  return (
    <section className="view">
      <div className={`msg-wrap ${mobileShowThread ? 'show-thread' : ''}`}>
        <div className="conv-list">
          <div className="conv-search">
            <div className="conv-search-box">
              <Icon name="search" size={15} strokeWidth={1.5} />
              <input
                type="text"
                placeholder={t('search_conv')}
                value={convSearch}
                onChange={(e) => setConvSearch(e.target.value)}
              />
            </div>
          </div>
          <div>
            {filteredConvos.map(({ c, index }) => {
              const chBg =
                c.ch === 'wa' ? '#23D3C2' : c.ch === 'sms' ? '#4CB8F6' : '#9B78FF';
              const chIconName =
                c.ch === 'wa' ? 'whatsapp' : c.ch === 'sms' ? 'message' : 'mail';
              return (
                <div
                  key={c.id}
                  className={`conv ${index === activeConvIdx ? 'on' : ''}`}
                  onClick={() => selectConversation(index)}
                >
                  <div className="ci">
                    <div className="mini-ava">{c.in}</div>
                    <div className="ch-badge" style={{ background: chBg }}>
                      <Icon name={chIconName} size={9} strokeWidth={2.2} style={{ color: '#FFFFFF' }} />
                    </div>
                  </div>
                  <div className="cmid">
                    <div className="cn">{c.n}</div>
                    <div className="cp">{c.last}</div>
                  </div>
                  <div className="cr">
                    <span className="ct">{c.time}</span>
                    {c.unread > 0 && <span className="unread">{c.unread}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Thread */}
        <div className="thread">
          <div className="thread-hd">
            <button
              className="icon-btn msg-back-btn"
              onClick={() => setMobileShowThread(false)}
              aria-label={t('back')}
            >
              <Icon name="arrow-left" size={16} strokeWidth={1.5} />
            </button>
            <div className="mini-ava">{activeConv.in}</div>
            <div style={{ flex: 1 }}>
              <div className="tn">{activeConv.n}</div>
              <div className="ts">
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background:
                      activeConv.ch === 'wa'
                        ? '#23D3C2'
                        : activeConv.ch === 'sms'
                        ? '#4CB8F6'
                        : '#9B78FF',
                    display: 'inline-block',
                  }}
                />
                <span>
                  {activeConv.ch === 'wa'
                    ? 'WhatsApp'
                    : activeConv.ch === 'sms'
                    ? 'SMS'
                    : 'Email'}{' '}
                  · {t(activeConv.segKey)}
                </span>
              </div>
            </div>
            <button
              className="icon-btn"
              onClick={() => navigate('/calls')}
              title={t('msg_call_history')}
            >
              <Icon name="phone" size={16} strokeWidth={1.5} />
            </button>
          </div>

          <div className="thread-body" ref={threadBodyRef}>
            <div className="day-sep">{t('msg_today')}</div>
            {activeConv.msgs.map((m, idx) => {
              if (m.sender === 'in') {
                return (
                  <div className="bubble in" key={idx}>
                    {m.text}
                    <div className="bt">{m.time}</div>
                  </div>
                );
              }
              if (m.sender === 'ai') {
                return (
                  <div className="bubble ai" key={idx}>
                    <div className="bub-ai-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Icon name="sparkle" size={10} strokeWidth={1.5} />
                      <span>{t('msg_ai_autoreply').replace('✦ ', '')}</span>
                    </div>
                    <div>{m.text}</div>
                    <div className="bt">{m.time}</div>
                  </div>
                );
              }
              return (
                <div className="bubble out" key={idx}>
                  {m.text}
                  <div className="bt" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 3 }}>
                    <span>{m.time}</span>
                    <Icon name="check-check" size={12} strokeWidth={1.5} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="composer">
            <div className="comp-top">
              <div className="comp-ch">
                <button
                  className={activeChan === 'wa' ? 'on' : ''}
                  onClick={() => setActiveChan('wa')}
                >
                  <Icon name="whatsapp" size={13} strokeWidth={1.5} />
                  <span>WhatsApp</span>
                </button>
                <button
                  className={activeChan === 'sms' ? 'on' : ''}
                  onClick={() => setActiveChan('sms')}
                >
                  <Icon name="message" size={13} strokeWidth={1.5} />
                  <span>SMS</span>
                </button>
                <button
                  className={activeChan === 'email' ? 'on' : ''}
                  onClick={() => setActiveChan('email')}
                >
                  <Icon name="mail" size={13} strokeWidth={1.5} />
                  <span>Email</span>
                </button>
              </div>

              <div style={{ position: 'relative', marginLeft: 'auto' }}>
                <button
                  className="comp-tmpl"
                  onClick={() => setTmplMenuOpen((o) => !o)}
                >
                  <Icon name="templates" size={14} strokeWidth={1.5} />
                  <span>{t('templates')}</span>
                </button>
                {tmplMenuOpen && (
                  <div className="tmpl-menu">
                    {MOCK_MESSAGE_TEMPLATES.map((tm) => (
                      <button
                        key={tm.titleKey}
                        onClick={() => {
                          setComposerText(
                            t(tm.bodyKey).replace('{name}', activeConv.n.split(' ')[0])
                          );
                          setTmplMenuOpen(false);
                        }}
                      >
                        <span className="tm-t">{t(tm.titleKey)}</span>
                        <br />
                        {t(tm.bodyKey)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="comp-in">
              <textarea
                rows={1}
                placeholder={t('msg_write_ph')}
                value={composerText}
                onChange={(e) => setComposerText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
              />
              <button className="send" onClick={sendMessage} aria-label={t('send')}>
                <Icon name="send" size={17} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
