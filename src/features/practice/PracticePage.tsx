import { ArrowUpRight, BookOpenText, Brain, CheckCheck, Layers3 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/Breadcrumbs';

const activities=[{key:'vocabulary',icon:BookOpenText,href:'/courses?category=vocabulary',tone:'blue'},{key:'grammar',icon:Brain,href:'/courses?category=grammar',tone:'rose'},{key:'flashcards',icon:Layers3,href:'/courses?category=flashcards',tone:'gold'},{key:'quizzes',icon:CheckCheck,href:'/courses?category=quizzes',tone:'green'}] as const;
export function PracticePage(){const{t}=useTranslation();return <div className="practice-page"><Breadcrumbs items={[{label:t('nav.practice')}]}/><div className="practice-heading"><p className="section-eyebrow">{t('hero.practice')}</p><h1>{t('practice.title')}</h1><p>{t('practice.text')}</p></div><div className="activity-grid">{activities.map(({key,icon:Icon,href,tone})=><Link to={href} className={`activity-card activity-card--${tone}`} key={key}><span className="activity-card__icon"><Icon size={20}/></span><span><strong>{t(`practice.${key}`)}</strong><small>{t(`practice.${key==='vocabulary'?'vocabText':`${key}Text`}`)}</small></span><ArrowUpRight size={17}/></Link>)}</div><p className="preview-note">{t('catalog.sample')}</p></div>}
