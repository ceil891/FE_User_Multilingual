import { ArrowRight, ArrowUpRight, BookOpenCheck, Languages, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLearningLanguage } from '../../state/LearningLanguageContext';
import { LearningLanguageSelect } from '../../components/LanguageSelectors';
import { learningLanguageNames, learningLanguages } from '../../i18n/resources';

const symbols = { en: 'A', zh: '文', ja: 'あ', ko: '한' } as const;
const tileStyles = { en: 'language-tile--en', zh: 'language-tile--zh', ja: 'language-tile--ja', ko: 'language-tile--ko' } as const;

export function HomePage() {
  const { t } = useTranslation(); const { learningLanguage, setLearningLanguage } = useLearningLanguage();
  return <div className="home-page">
    <section className="home-hero">
      <div className="home-hero__copy"><span className="hero-kicker"><Sparkles size={14}/>{t('home.eyebrow')}</span><h1>{t('home.title')}</h1><p>{t('home.subtitle')}</p><div className="home-hero__actions"><LearningLanguageSelect/><Link className="button button--white" to="/courses">{t('home.exploreCourses')}<ArrowRight size={17}/></Link></div><span className="home-hero__hint"><Languages size={14}/>{t('common.independentLanguages')}</span></div>
      <div className="home-hero__art" aria-hidden="true"><span className="art-orbit art-orbit--one"/><span className="art-orbit art-orbit--two"/><span className="art-circle"/><span className="art-card art-card--top">你好<small>nǐ hǎo</small></span><span className="art-card art-card--side">こんにちは<small>konnichiwa</small></span><span className="art-book">{learningLanguage ? symbols[learningLanguage] : '言'}</span><span className="art-spark">✳</span></div>
    </section>

    <section className="language-section" aria-labelledby="language-title"><div className="section-heading"><div><p className="section-eyebrow">{t('home.languages')}</p><h2 id="language-title">{t('home.choose')}</h2></div><span className="section-meta">{learningLanguages.length} <ArrowUpRight size={15}/></span></div>
      <div className="language-grid">{learningLanguages.map(language=><button key={language} className={`language-tile ${tileStyles[language]}${learningLanguage===language?' is-selected':''}`} aria-pressed={learningLanguage===language} onClick={()=>setLearningLanguage(language)}><span className="language-tile__symbol">{symbols[language]}</span><span className="language-tile__copy"><strong>{learningLanguageNames[language]}</strong><small>{language.toUpperCase()}</small></span><ArrowUpRight className="language-tile__arrow" size={17}/></button>)}</div>
    </section>

    <section className="home-content-grid"><article className="content-panel"><div className="panel-title"><div><p className="section-eyebrow">{t('home.yourCourses')}</p><h2>{t('home.yourCoursesText')}</h2></div><span className="panel-icon"><BookOpenCheck size={17}/></span></div>
      <div className="empty-state"><span className="empty-state__icon"><BookOpenCheck size={20}/></span><p>{learningLanguage ? t('catalog.sample') : t('common.noLanguageText')}</p></div>
      <Link to="/courses" className="text-action">{t('home.exploreCourses')}<ArrowRight size={15}/></Link>
    </article><article className="content-panel start-panel"><span className="start-panel__badge"><Sparkles size={16}/></span><p className="section-eyebrow">{t('home.begin')}</p><h2>{t('home.beginText')}</h2><Link to="/courses" className="button button--primary">{t('home.browse')}<ArrowRight size={16}/></Link><span className="start-panel__decoration" aria-hidden="true">Aa</span></article></section>
  </div>;
}
