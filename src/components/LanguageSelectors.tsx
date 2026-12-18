import { useTranslation } from 'react-i18next';
import { localeNames, locales, learningLanguageNames, learningLanguages, type LearningLanguage } from '../i18n/resources';
import { useLearningLanguage } from '../state/LearningLanguageContext';
import i18n from '../i18n';

export function LearningLanguageSelect({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const { learningLanguage, setLearningLanguage } = useLearningLanguage();
  return <label className={`language-control${compact ? ' language-control--compact' : ''}`}>
    <span>{t('common.learningLanguage')}</span>
    <select aria-label={t('common.learningLanguage')} value={learningLanguage ?? ''} onChange={event => setLearningLanguage((learningLanguages as readonly string[]).includes(event.target.value) ? event.target.value as LearningLanguage : null)}>
      <option value="">{t('common.chooseLanguage')}</option>{learningLanguages.map(language => <option value={language} key={language}>{learningLanguageNames[language]}</option>)}
    </select>
  </label>;
}

export function InterfaceLanguageSelect() {
  const { t } = useTranslation();
  return <label className="interface-control"><span className="sr-only">{t('common.interfaceLanguage')}</span>
    <select aria-label={t('common.interfaceLanguage')} value={i18n.resolvedLanguage ?? 'en'} onChange={event => void i18n.changeLanguage(event.target.value)}>
      {locales.map(locale => <option value={locale} key={locale}>{localeNames[locale]}</option>)}
    </select>
  </label>;
}
