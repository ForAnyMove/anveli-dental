import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BUILDER_OBJECTIONS,
  INITIAL_BUILDER_STEPS,
  INITIAL_CALLS,
  INITIAL_CAMPAIGNS,
  INITIAL_CONVERSATIONS,
  INITIAL_FLOWS,
  INITIAL_SEGMENTS,
} from '../data/mockData';
import type {
  CallRecord,
  CampaignRecord,
  ConversationThread,
  FlowObjection,
  FlowRecord,
  FlowStep,
  Language,
  SegmentRecord,
  ThemeMode,
} from '../data/mockData';
import { tr } from '../i18n/translations';

interface AppContextValue {
  theme: ThemeMode;
  setTheme: React.Dispatch<React.SetStateAction<ThemeMode>>;
  toggleTheme: () => void;
  lang: Language;
  setLang: React.Dispatch<React.SetStateAction<Language>>;
  t: (key: string) => string;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;

  /* Data Entities */
  calls: CallRecord[];
  campaigns: CampaignRecord[];
  toggleCampaignStatus: (id: string) => void;
  addCampaign: (camp: CampaignRecord) => void;
  segments: SegmentRecord[];
  addSegment: (seg: SegmentRecord) => void;
  flows: FlowRecord[];
  builderTitleKey: string;
  setBuilderTitleKey: React.Dispatch<React.SetStateAction<string>>;
  builderSteps: FlowStep[];
  setBuilderSteps: React.Dispatch<React.SetStateAction<FlowStep[]>>;
  builderObjections: FlowObjection[];
  setBuilderObjections: React.Dispatch<React.SetStateAction<FlowObjection[]>>;
  convos: ConversationThread[];
  setConvos: React.Dispatch<React.SetStateAction<ConversationThread[]>>;

  /* Overlays */
  selectedCall: CallRecord | null;
  setSelectedCall: React.Dispatch<React.SetStateAction<CallRecord | null>>;
  helpOpen: boolean;
  setHelpOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeModal: 'campaign' | 'segment' | null;
  setActiveModal: React.Dispatch<React.SetStateAction<'campaign' | 'segment' | null>>;
  toastMsg: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [lang, setLang] = useState<Language>('en');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const [calls] = useState<CallRecord[]>(INITIAL_CALLS);
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>(INITIAL_CAMPAIGNS);
  const [segments, setSegments] = useState<SegmentRecord[]>(INITIAL_SEGMENTS);
  const [flows] = useState<FlowRecord[]>(INITIAL_FLOWS);
  const [builderTitleKey, setBuilderTitleKey] = useState<string>('fl_react_b_full');
  const [builderSteps, setBuilderSteps] = useState<FlowStep[]>(INITIAL_BUILDER_STEPS);
  const [builderObjections, setBuilderObjections] = useState<FlowObjection[]>(INITIAL_BUILDER_OBJECTIONS);
  const [convos, setConvos] = useState<ConversationThread[]>(INITIAL_CONVERSATIONS);

  const [selectedCall, setSelectedCall] = useState<CallRecord | null>(null);
  const [helpOpen, setHelpOpen] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<'campaign' | 'segment' | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCall(null);
        setHelpOpen(false);
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = (key: string) => tr(lang, key);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 2600);
  };

  const toggleCampaignStatus = (id: string) => {
    setCampaigns((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Active' ? 'Paused' : 'Active' }
          : item
      )
    );
  };

  const addCampaign = (camp: CampaignRecord) => {
    setCampaigns((prev) => [camp, ...prev]);
  };

  const addSegment = (seg: SegmentRecord) => {
    setSegments((prev) => [...prev, seg]);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        lang,
        setLang,
        t,
        sidebarOpen,
        setSidebarOpen,
        calls,
        campaigns,
        toggleCampaignStatus,
        addCampaign,
        segments,
        addSegment,
        flows,
        builderTitleKey,
        setBuilderTitleKey,
        builderSteps,
        setBuilderSteps,
        builderObjections,
        setBuilderObjections,
        convos,
        setConvos,
        selectedCall,
        setSelectedCall,
        helpOpen,
        setHelpOpen,
        activeModal,
        setActiveModal,
        toastMsg,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
