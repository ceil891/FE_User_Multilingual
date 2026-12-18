import { ArrowRight, BookOpenCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { ContentHero } from '../../components/ContentHero';
import { useLearningLanguage } from '../../state/LearningLanguageContext';
import { learningLanguageNames } from '../../i18n/resources';

const symbols = { en:'A', zh:'文', ja:'あ', ko:'한' } as const;
export function CourseDetailPage() {
  const { t } = useTranslation(); const { courseId } = useParams(); const { learningLanguage } = useLearningLanguage();
  if (!learningLanguage) return <div className="catalog-empty"><h1>{t('common.noLanguageTitle')}</h1><p>{t('catalog.chooseLanguage')}</p><Link className="text-action" to="/courses">{t('catalog.title')}<ArrowRight size={15}/></Link></div>;
  return <div className="course-detail-page"><Breadcrumbs items={[{ label: t('nav.courses'), href: '/courses' }, { label: t('hero.course') }]}/>
    <ContentHero category={`${learningLanguageNames[learningLanguage]} · ${t('hero.course')}`} title={t('hero.detailTitle')} description={t('hero.detailText')} symbol={symbols[learningLanguage]}/>
    <section className="course-overview"><div><p className="section-eyebrow">{t('catalog.titleDetail')}</p><h2>{t('hero.detailTitle')}</h2><p>{t('catalog.sample')}</p><span className="preview-chip">{t('common.preview')} · {courseId}</span></div><div className="course-overview__aside"><BookOpenCheck size={20}/><strong>{t('common.loading')}</strong><span>{t('catalog.lessonListPending')}</span></div></section>
  </div>;
}
