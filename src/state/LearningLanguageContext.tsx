import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { learningLanguages, type LearningLanguage } from '../i18n/resources';

type LearningLanguageContextValue = { learningLanguage: LearningLanguage | null; setLearningLanguage: (value: LearningLanguage | null) => void };
const LearningLanguageContext = createContext<LearningLanguageContextValue | null>(null);

function loadLanguage(): LearningLanguage | null {
  try { const value = localStorage.getItem('lingua.learning-language'); return value && (learningLanguages as readonly string[]).includes(value) ? value as LearningLanguage : null; }
  catch { return null; }
}

export function LearningLanguageProvider({ children }: { children: ReactNode }) {
  const [learningLanguage, setState] = useState<LearningLanguage | null>(loadLanguage);
  const setLearningLanguage = (value: LearningLanguage | null) => {
    setState(value);
    try { if (value) localStorage.setItem('lingua.learning-language', value); else localStorage.removeItem('lingua.learning-language'); }
    catch { /* The choice remains active for this session. */ }
  };
  const value = useMemo(() => ({ learningLanguage, setLearningLanguage }), [learningLanguage]);
  return <LearningLanguageContext.Provider value={value}>{children}</LearningLanguageContext.Provider>;
}

export function useLearningLanguage() {
  const value = useContext(LearningLanguageContext);
  if (!value) throw new Error('useLearningLanguage must be used within LearningLanguageProvider');
  return value;
}
