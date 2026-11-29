/**
 * ============================================================================
 * ANVELI DENTAL — MOCK DATA & PLACEHOLDERS INVENTORY
 * ============================================================================
 * All mock values below use i18n translation keys (no hardcoded UI text) and
 * are centralized for easy replacement with real backend endpoints.
 * ============================================================================
 */

export type Language = 'en' | 'fr' | 'ru';
export type ThemeMode = 'light' | 'dark';
export type ViewId =
  | 'dashboard'
  | 'campaigns'
  | 'segments'
  | 'flows'
  | 'flowbuilder'
  | 'calls'
  | 'quality'
  | 'agents'
  | 'scheduling'
  | 'followup'
  | 'hubspot'
  | 'settings';

export type OutcomeKey = 'transfer' | 'appt' | 'follow' | 'closed' | 'hot';

export interface CallRecord {
  id: string;
  n: string;          // Patient full name
  in: string;         // Avatar initials
  lang: 'FR' | 'EN' | 'FR/EN';
  flowKey: string;    // i18n key for flow name
  dur: string;        // Call duration (MM:SS)
  out: OutcomeKey;    // Outcome tag key
  conf: number;       // AI confidence score (0..1)
  time: string;       // Timestamp (HH:MM)
  segKey: string;     // i18n key for lead segment name
  interestKey: string;// i18n key for dental treatment interest
  flag: boolean;      // Medical question flagged for human escalation
}

export interface CampaignRecord {
  id: string;
  nameKey: string;    // i18n key or user-entered name
  flowKey: string;    // i18n key for flow name
  lang: string;
  status: 'Active' | 'Paused';
  called: number;
  total: number;
  ans: string;
  appt: string;
  tr: string;
}

export interface FlowRecord {
  id: string;
  nameKey: string;
  descKey: string;
  verKey: string;
  calls: number;
  ans: string;
  appt: string;
  win: boolean;
  group: 'reactivation' | 'other';
}

export interface FlowStep {
  id: string;
  titleKey: string;
  tagKey: string;
  c: string;
  msg: string;
  branch?: boolean;
  decision?: boolean;
}

export interface FlowObjection {
  id: string;
  trigger: string;
  response: string;
}

export interface SegmentRecord {
  id: string;
  nameKey: string;
  descKey: string;
  count: number;
  conv: string;
  color: string;
  wash: string;
  cd: string;
  icon: 'plus' | 'clock' | 'close' | 'calendar' | 'info';
}

export type ChannelKey = 'wa' | 'sms' | 'email';
export type MessageSender = 'in' | 'out' | 'ai';

export interface ChatMessage {
  sender: MessageSender;
  text: string;
  time: string;
}

export interface ConversationThread {
  id: string;
  n: string;
  in: string;
  ch: ChannelKey;
  last: string;
  time: string;
  unread: number;
  segKey: string;
  msgs: ChatMessage[];
}

export interface SegmentCondition {
  id: string;
  fieldKey: string;
  opKey: string;
  valKey: string;
}

/* ---------- MOCK: Current Logged-In User & Live Status ---------- */
export const MOCK_CURRENT_USER = {
  name: 'Sophie Martin',
  initials: 'SM',
  roleKey: 'role',
  liveCallsCount: 7,
};

/* ---------- MOCK: Live Call Hero Card on Dashboard ---------- */
export const MOCK_LIVE_CALL = {
  patientName: 'Claire Lefèvre',
  initials: 'CL',
  metaKey: 'lc_meta',
  languageFlag: 'FR',
  duration: '02:14',
  script: [
    ['ai', 'Bonjour Claire, ici l\u2019assistante d\u2019Anveli Dental.'],
    ['pt', 'Bonjour, oui\u00a0?'],
    ['ai', 'Vous nous aviez contactés au sujet d\u2019un traitement. Est-ce toujours d\u2019actualité\u00a0?'],
    ['pt', 'Oui, mais j\u2019hésite encore un peu.'],
    ['ai', 'Je comprends tout à fait. Puis-je vous proposer un échange avec un spécialiste\u00a0?'],
  ] as [string, string][],
};

/* ---------- MOCK: Dashboard KPIs ---------- */
export const MOCK_DASHBOARD_KPIS = {
  callsToday: { value: '2,184', change: '8.2%' },
  appointments: { value: '148', change: '12%' },
  liveTransfers: { value: '96', change: '5.1%' },
  answerRate: { value: '36.4%', change: '1.3pt' },
};

/* ---------- MOCK: 7-Day Call Volume Chart Data ---------- */
export const MOCK_CHART_VOLUME = {
  dayKeys: ['day_mon', 'day_tue', 'day_wed', 'day_thu', 'day_fri', 'day_sat', 'day_sun'],
  appointments: [110, 132, 128, 141, 148, 96, 72],
  transfers: [80, 88, 92, 86, 96, 70, 54],
  followUp: [210, 230, 224, 240, 236, 180, 150],
};

/* ---------- MOCK: Conversion Funnel ---------- */
export const MOCK_FUNNEL: { labelKey: string; count: number; colorVar: string }[] = [
  { labelKey: 'fn_reached', count: 6250, colorVar: 'var(--primary-500)' },
  { labelKey: 'fn_answered', count: 2184, colorVar: 'var(--primary-400)' },
  { labelKey: 'fn_interested', count: 918, colorVar: 'var(--accent-pink)' },
  { labelKey: 'fn_hot', count: 332, colorVar: 'var(--accent-coral)' },
  { labelKey: 'fn_booked', count: 244, colorVar: 'var(--accent-blue)' },
];

/* ---------- MOCK: Outcome Definitions ---------- */
export const OUTCOME_META: Record<OutcomeKey, { className: string; labelKey: string }> = {
  transfer: { className: 'transfer', labelKey: 'out_transfer' },
  appt: { className: 'appt', labelKey: 'out_appt' },
  follow: { className: 'follow', labelKey: 'out_follow' },
  closed: { className: 'closed', labelKey: 'out_closed' },
  hot: { className: 'hot', labelKey: 'out_hot' },
};

/* ---------- MOCK: Call Logs ---------- */
export const INITIAL_CALLS: CallRecord[] = [
  { id: 'c1', n: 'Claire Lefèvre', in: 'CL', lang: 'FR', flowKey: 'fl_react_b', dur: '2:42', out: 'transfer', conf: 0.94, time: '14:32', segKey: 'seg_short_inactive', interestKey: 'int_full_mouth', flag: false },
  { id: 'c2', n: 'James Whitmore', in: 'JW', lang: 'EN', flowKey: 'fl_new_lead', dur: '3:10', out: 'appt', conf: 0.91, time: '14:29', segKey: 'seg_short_new', interestKey: 'int_implants', flag: false },
  { id: 'c3', n: 'Amélie Rousseau', in: 'AR', lang: 'FR', flowKey: 'fl_noshow', dur: '1:58', out: 'appt', conf: 0.88, time: '14:21', segKey: 'seg_short_noshow', interestKey: 'int_implants_2', flag: false },
  { id: 'c4', n: 'Daniel Okoro', in: 'DO', lang: 'EN', flowKey: 'fl_info_short', dur: '2:05', out: 'follow', conf: 0.72, time: '14:18', segKey: 'seg_short_info', interestKey: 'int_consult', flag: false },
  { id: 'c5', n: 'Sophie Bernard', in: 'SB', lang: 'FR', flowKey: 'fl_react_b', dur: '0:46', out: 'closed', conf: 0.83, time: '14:12', segKey: 'seg_short_inactive', interestKey: 'int_not_relevant', flag: false },
  { id: 'c6', n: 'Marcus Klein', in: 'MK', lang: 'EN', flowKey: 'fl_new_lead', dur: '4:22', out: 'transfer', conf: 0.79, time: '14:05', segKey: 'seg_short_new', interestKey: 'int_full_price', flag: true },
  { id: 'c7', n: 'Léa Moreau', in: 'LM', lang: 'FR', flowKey: 'fl_30_days', dur: '2:30', out: 'appt', conf: 0.90, time: '13:58', segKey: 'seg_short_30d', interestKey: 'int_implants_short', flag: false },
  { id: 'c8', n: 'Thomas Nowak', in: 'TN', lang: 'EN', flowKey: 'fl_react_c', dur: '1:12', out: 'follow', conf: 0.68, time: '13:51', segKey: 'seg_short_inactive', interestKey: 'int_undecided', flag: false },
  { id: 'c9', n: 'Camille Dubois', in: 'CD', lang: 'FR', flowKey: 'fl_noshow', dur: '3:04', out: 'transfer', conf: 0.92, time: '13:44', segKey: 'seg_short_noshow', interestKey: 'int_full_mouth', flag: false },
  { id: 'c10', n: 'Robert Adeyemi', in: 'RA', lang: 'EN', flowKey: 'fl_info_short', dur: '2:48', out: 'appt', conf: 0.86, time: '13:37', segKey: 'seg_short_info', interestKey: 'int_implants_4', flag: false },
];

/* ---------- MOCK: Call Drawer Sample Transcripts ---------- */
export const MOCK_CALL_TRANSCRIPTS: Record<'fr' | 'en', [string, string][]> = {
  fr: [
    ['ai', 'Bonjour, je suis l\u2019assistante d\u2019Anveli Dental. Est-ce bien Claire\u00a0?'],
    ['pt', 'Oui, c\u2019est moi.'],
    ['ai', 'Vous nous aviez contactés il y a quelques mois au sujet d\u2019un traitement dentaire. Est-ce toujours d\u2019actualité pour vous\u00a0?'],
    ['pt', 'Oui, j\u2019y pense encore, mais je ne suis pas sûre du coût.'],
    ['ai', 'Je comprends. Le prix dépend de votre situation, et c\u2019est justement ce qu\u2019un de nos spécialistes peut évaluer. Souhaitez-vous que je vous mette en relation maintenant\u00a0?'],
    ['pt', 'Oui, volontiers.'],
  ],
  en: [
    ['ai', 'Hello, this is the Anveli Dental assistant. Am I speaking with James?'],
    ['pt', 'Yes, that\u2019s me.'],
    ['ai', 'You enquired with us about dental implants recently. Is that still something you\u2019re considering?'],
    ['pt', 'Yes, I\u2019d like to know more about the options.'],
    ['ai', 'Happy to help. The best next step is a short consultation with one of our specialists. I have a slot on Thursday at 3pm \u2014 shall I book it?'],
    ['pt', 'Thursday works, yes.'],
  ],
};

/* ---------- MOCK: Outbound Campaigns ---------- */
export const INITIAL_CAMPAIGNS: CampaignRecord[] = [
  { id: 'camp1', nameKey: 'camp_fr_inactive', flowKey: 'fl_react_b', lang: 'FR', status: 'Active', called: 1240, total: 1800, ans: '34%', appt: '16%', tr: '8%' },
  { id: 'camp2', nameKey: 'camp_new_web', flowKey: 'fl_immediate', lang: 'FR/EN', status: 'Active', called: 412, total: 412, ans: '41%', appt: '19%', tr: '11%' },
  { id: 'camp3', nameKey: 'camp_noshow_rec', flowKey: 'fl_noshow', lang: 'FR', status: 'Active', called: 286, total: 340, ans: '38%', appt: '22%', tr: '9%' },
  { id: 'camp4', nameKey: 'camp_en_implant', flowKey: 'fl_new_lead', lang: 'EN', status: 'Active', called: 198, total: 260, ans: '36%', appt: '15%', tr: '10%' },
  { id: 'camp5', nameKey: 'camp_req_info_q2', flowKey: 'fl_info_short', lang: 'FR/EN', status: 'Paused', called: 540, total: 540, ans: '29%', appt: '12%', tr: '6%' },
];

/* ---------- MOCK: Conversation Flows ---------- */
export const INITIAL_FLOWS: FlowRecord[] = [
  { id: 'f1', nameKey: 'fl_react_a_full', descKey: 'fl_react_a_desc', verKey: 'ver_a', calls: 512, ans: '34%', appt: '12%', win: false, group: 'reactivation' },
  { id: 'f2', nameKey: 'fl_react_b_full', descKey: 'fl_react_b_desc', verKey: 'ver_best', calls: 508, ans: '36%', appt: '16%', win: true, group: 'reactivation' },
  { id: 'f3', nameKey: 'fl_react_c_full', descKey: 'fl_react_c_desc', verKey: 'ver_a', calls: 497, ans: '32%', appt: '10%', win: false, group: 'reactivation' },
  { id: 'f4', nameKey: 'fl_new_lead', descKey: 'fl_new_lead_desc', verKey: 'ver_live', calls: 1180, ans: '41%', appt: '19%', win: false, group: 'other' },
  { id: 'f5', nameKey: 'fl_noshow', descKey: 'fl_noshow_desc', verKey: 'ver_best', calls: 640, ans: '38%', appt: '22%', win: true, group: 'other' },
  { id: 'f6', nameKey: 'fl_info_full', descKey: 'fl_info_desc', verKey: 'ver_live', calls: 720, ans: '31%', appt: '13%', win: false, group: 'other' },
];

/* ---------- MOCK: Flow Builder Steps & Objections ---------- */
export const INITIAL_BUILDER_STEPS: FlowStep[] = [
  { id: 's1', titleKey: 'st_greeting', tagKey: 'tag_opening', c: 'var(--primary-500)', msg: 'Bonjour, je suis l\u2019assistante d\u2019Anveli Dental. Est-ce bien {patient_name}\u00a0?' },
  { id: 's2', titleKey: 'st_ref_enq', tagKey: 'tag_context', c: 'var(--accent-pink)', msg: 'Vous nous aviez contactés il y a quelque temps au sujet d\u2019un traitement dentaire.' },
  { id: 's3', titleKey: 'st_check_rel', tagKey: 'tag_question', c: 'var(--accent-yellow)', msg: 'Est-ce toujours d\u2019actualité pour vous\u00a0?', branch: true },
  { id: 's4', titleKey: 'st_qualify', tagKey: 'tag_question', c: 'var(--accent-yellow)', msg: 'Quel type de traitement vous intéresse — implants ou restauration complète\u00a0?' },
  { id: 's5', titleKey: 'st_decision', tagKey: 'tag_routing', c: 'var(--accent-blue)', msg: '', decision: true },
  { id: 's6', titleKey: 'st_closing', tagKey: 'tag_ending', c: 'var(--accent-green)', msg: 'Merci beaucoup pour votre temps, {patient_name}. Excellente journée\u00a0!' },
];

export const INITIAL_BUILDER_OBJECTIONS: FlowObjection[] = [
  {
    id: 'obj1',
    trigger: '“It\u2019s too expensive”',
    response: 'Je comprends. Le tarif dépend de votre situation, c\u2019est justement ce qu\u2019un spécialiste peut évaluer gratuitement.',
  },
  {
    id: 'obj2',
    trigger: '“I need to think about it”',
    response: 'Bien sûr. Puis-je vous réserver un créneau sans engagement, que vous pourrez déplacer à tout moment\u00a0?',
  },
];

/* ---------- MOCK: Lead Segments ---------- */
export const INITIAL_SEGMENTS: SegmentRecord[] = [
  { id: 'seg1', nameKey: 'seg_new_title', descKey: 'seg_new_desc', count: 1420, conv: '19%', color: 'var(--primary-500)', wash: 'var(--primary-100)', cd: 'var(--primary-500)', icon: 'plus' },
  { id: 'seg2', nameKey: 'seg_inactive_title', descKey: 'seg_inactive_desc', count: 3680, conv: '11%', color: 'var(--accent-pink)', wash: 'var(--tint-pink)', cd: 'var(--ink-pink)', icon: 'clock' },
  { id: 'seg3', nameKey: 'seg_noshow_title', descKey: 'seg_noshow_desc', count: 2140, conv: '22%', color: 'var(--accent-coral)', wash: 'var(--tint-coral)', cd: 'var(--ink-coral)', icon: 'close' },
  { id: 'seg4', nameKey: 'seg_30d_title', descKey: 'seg_30d_desc', count: 1760, conv: '9%', color: 'var(--accent-yellow)', wash: 'var(--tint-yellow)', cd: 'var(--ink-yellow)', icon: 'calendar' },
  { id: 'seg5', nameKey: 'seg_info_title', descKey: 'seg_info_desc', count: 980, conv: '13%', color: 'var(--accent-blue)', wash: 'var(--tint-blue)', cd: 'var(--ink-blue)', icon: 'info' },
];

/* ---------- MOCK: Follow-up Messaging Threads & Templates ---------- */
export const INITIAL_CONVERSATIONS: ConversationThread[] = [
  {
    id: 'conv1',
    n: 'Claire Lefèvre',
    in: 'CL',
    ch: 'wa',
    last: 'Oui, jeudi me convient très bien.',
    time: '2m',
    unread: 2,
    segKey: 'seg_short_inactive',
    msgs: [
      { sender: 'in', text: 'Bonjour, oui c\u2019est bien moi.', time: '10:02' },
      { sender: 'ai', text: 'Vous nous aviez contactés au sujet d\u2019un traitement. Est-ce toujours d\u2019actualité\u00a0?', time: '10:02' },
      { sender: 'in', text: 'Oui, mais j\u2019hésite sur le budget.', time: '10:04' },
      { sender: 'out', text: 'Je comprends. Un spécialiste peut évaluer votre cas gratuitement. Jeudi 15h vous conviendrait-il\u00a0?', time: '10:05' },
      { sender: 'in', text: 'Oui, jeudi me convient très bien.', time: '10:06' },
    ],
  },
  {
    id: 'conv2',
    n: 'James Whitmore',
    in: 'JW',
    ch: 'email',
    last: 'Thanks, I\u2019ll see you Thursday.',
    time: '18m',
    unread: 0,
    segKey: 'seg_short_new',
    msgs: [
      { sender: 'out', text: 'Hi James, confirming your implant consultation on Thu 2 Oct, 3:00pm.', time: '09:40' },
      { sender: 'in', text: 'Thanks, I\u2019ll see you Thursday.', time: '09:52' },
    ],
  },
  {
    id: 'conv3',
    n: 'Amélie Rousseau',
    in: 'AR',
    ch: 'wa',
    last: 'Pouvez-vous me rappeler demain\u00a0?',
    time: '1h',
    unread: 1,
    segKey: 'seg_short_noshow',
    msgs: [
      { sender: 'ai', text: 'Bonjour Amélie, vous aviez un rendez-vous que nous n\u2019avons pas pu confirmer. Souhaitez-vous le reprogrammer\u00a0?', time: '08:30' },
      { sender: 'in', text: 'Pouvez-vous me rappeler demain\u00a0?', time: '08:41' },
    ],
  },
  {
    id: 'conv4',
    n: 'Daniel Okoro',
    in: 'DO',
    ch: 'sms',
    last: 'What are the options for full mouth?',
    time: '3h',
    unread: 0,
    segKey: 'seg_short_info',
    msgs: [
      { sender: 'out', text: 'Hi Daniel, here\u2019s the info you asked for on our treatments.', time: '06:15' },
      { sender: 'in', text: 'What are the options for full mouth?', time: '06:40' },
    ],
  },
  {
    id: 'conv5',
    n: 'Léa Moreau',
    in: 'LM',
    ch: 'wa',
    last: 'Parfait, merci beaucoup\u00a0!',
    time: '5h',
    unread: 0,
    segKey: 'seg_short_30d',
    msgs: [
      { sender: 'ai', text: 'Bonjour Léa, votre consultation est confirmée pour lundi 10h.', time: '04:10' },
      { sender: 'in', text: 'Parfait, merci beaucoup\u00a0!', time: '04:12' },
    ],
  },
];

export const MOCK_MESSAGE_TEMPLATES = [
  { titleKey: 'tmpl_appt_t', bodyKey: 'tmpl_appt_b' },
  { titleKey: 'tmpl_missed_t', bodyKey: 'tmpl_missed_b' },
  { titleKey: 'tmpl_undecided_t', bodyKey: 'tmpl_undecided_b' },
];
