import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Filter, Globe2, Search } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { useLearningLanguage } from '../../state/LearningLanguageContext';
import { LearningLanguageSelect } from '../../components/LanguageSelectors';

const levels = ['allLevels', 'beginner', 'intermediate', 'advanced'] as const;
export function CoursesPage() {
  const { t } = useTranslation(); const [params, setParams] = useSearchParams(); const { learningLanguage } = useLearningLanguage();
  const activeLevel = params.get('level') ?? 'allLevels';
  return <div className="catalog-page"><Breadcrumbs items={[{ label: t('nav.courses') }]}/>
    <section className="catalog-heading"><div><span className="section-eyebrow">{t('hero.course')}</span><h1>{t('catalog.title')}</h1><p>{t('catalog.text')}</p></div><div className="catalog-heading__art" aria-hidden="true">学</div></section>
    <div className="catalog-toolbar"><div className="catalog-toolbar__filters"><span className="filter-title"><Filter size={15}/>{t('catalog.filters')}</span><LearningLanguageSelect compact/><label className="level-filter"><span className="sr-only">{t('common.level')}</span><select aria-label={t('common.level')} value={activeLevel} onChange={event=>{const next=new URLSearchParams(params);if(event.target.value==='allLevels')next.delete('level');else next.set('level',event.target.value);setParams(next);}}>{levels.map(level=><option key={level} value={level}>{t(`common.${level}`)}</option>)}</select></label></div><label className="catalog-search"><Search size={15}/><input aria-label={t('common.search')} placeholder={t('common.searchCourses')}/></label></div>
    {!learningLanguage ? <section className="catalog-empty"><span><Globe2 size={22}/></span><h2>{t('common.noLanguageTitle')}</h2><p>{t('catalog.chooseLanguage')}</p><LearningLanguageSelect/></section> : <section className="catalog-empty catalog-empty--results"><span><Search size={22}/></span><h2>{t('catalog.noResultsTitle')}</h2><p>{t('catalog.sample')}</p><span className="preview-chip">{t('common.preview')}</span></section>}
  </div>;
}
