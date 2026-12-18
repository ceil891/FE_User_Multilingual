import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';

type Fact = { value: string | number; label: string };
export function ContentHero({ category, title, description, facts = [], symbol = '文', action }: { category: string; title: string; description: string; facts?: Fact[]; symbol?: string; action?: ReactNode }) {
  const { t } = useTranslation();
  return <section className="content-hero">
    <div className="content-hero__copy">
      <span className="content-hero__badge"><BookOpen size={14}/>{category}</span>
      <h1>{title}</h1><p>{description}</p>
      {facts.length > 0 && <div className="content-hero__facts">{facts.slice(0, 3).map((fact, index) => <div className="content-hero__fact" key={`${fact.label}-${index}`}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</div>}
      {action && <div className="content-hero__action">{action}<span className="hero-action-hint"><Sparkles size={14}/>{t('home.mobileTip')}</span></div>}
    </div>
    <div className="content-hero__art" aria-hidden="true"><span className="hero-glyph">{symbol}</span><span className="hero-disc"/><span className="hero-spark">✦</span><span className="hero-arrow"><ArrowRight size={19}/></span></div>
  </section>;
}
