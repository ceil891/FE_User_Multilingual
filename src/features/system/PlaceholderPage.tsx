import { useTranslation } from 'react-i18next';
import { useLearningLanguage } from '../../state/LearningLanguageContext';
export function PlaceholderPage({ titleKey }: { titleKey: string }) {
  const { t } = useTranslation(); const { learningLanguage } = useLearningLanguage();
  return <section className="placeholder-page"><p className="eyebrow">{t('common.preview')}</p><h1>{t(titleKey)}</h1><p>{t('common.previewOnly')}</p>{!learningLanguage && <p>{t('common.noLanguageText')}</p>}</section>;
}
