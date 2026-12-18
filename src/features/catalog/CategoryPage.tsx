import { BookOpenCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { ContentHero } from '../../components/ContentHero';
import { useLearningLanguage } from '../../state/LearningLanguageContext';
import { learningLanguageNames } from '../../i18n/resources';

type CategoryKind = 'grammar' | 'vocabulary';
export function CategoryPage({ category }: { category: CategoryKind }) {
  const { t } = useTranslation(); const { learningLanguage } = useLearningLanguage();
  const titleKey = category === 'grammar' ? 'category.grammarTitle' : 'category.vocabularyTitle';
  const textKey = category === 'grammar' ? 'category.grammarText' : 'category.vocabularyText';
  const label = t(`nav.${category}`);
  return <div className="category-page"><Breadcrumbs items={[{ label: t('nav.courses'), href: '/courses' }, { label }]}/>
    <ContentHero category={label} title={t(titleKey)} description={t(textKey)} symbol={learningLanguage ? ({ en:'A',zh:'文',ja:'あ',ko:'한' } as const)[learningLanguage] : 'Aa'}/>
    <section className="category-content"><div><p className="section-eyebrow">{t('category.explore')}</p><h2>{t('category.learningTitle')}</h2><p>{learningLanguage ? t('category.apiPending', { language: learningLanguageNames[learningLanguage] }) : t('category.chooseLanguage')}</p></div><div className="category-content__status"><BookOpenCheck size={19}/><strong>{t('common.preview')}</strong><span>{t('category.apiPendingGeneric')}</span></div></section>
  </div>;
}
