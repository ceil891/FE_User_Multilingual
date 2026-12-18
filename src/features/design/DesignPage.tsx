import { ArrowRight, BookOpen, CircleAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { ContentHero } from '../../components/ContentHero';
import { localeNames, locales } from '../../i18n/resources';

export function DesignPage() {
  const { t, i18n } = useTranslation();
  return <div className="design-page"><Breadcrumbs items={[{ label: t('nav.design') }]}/><header className="design-intro"><p className="section-eyebrow">LINGUA HOUSE · UI KIT</p><h1>{t('design.title')}</h1><p>{t('design.subtitle')}</p><div className="locale-preview">{locales.map(locale => <button className={i18n.resolvedLanguage === locale ? 'is-active' : ''} onClick={() => void i18n.changeLanguage(locale)} key={locale}>{localeNames[locale]}</button>)}</div></header>
    <ContentHero category={t('hero.grammar')} title={t('hero.detailTitle')} description={t('hero.detailText')}/>
    <section className="design-section"><h2>{t('design.buttons')}</h2><div className="design-card-row"><button className="button button--primary">{t('design.action')}<ArrowRight size={16}/></button><button className="button button--soft">{t('design.secondary')}</button><button className="button button--soft" disabled>{t('common.unavailable')}</button></div></section>
    <section className="design-section"><h2>{t('design.fields')}</h2><label className="search-field"><span>{t('common.search')}</span><input placeholder={t('design.searchPlaceholder')}/></label></section>
    <section className="design-section"><h2>{t('design.states')}</h2><div className="state-cards"><article><BookOpen size={20}/><strong>{t('common.empty')}</strong><p>{t('common.noLanguageText')}</p></article><article><CircleAlert size={20}/><strong>{t('common.error')}</strong><p>{t('common.retry')}</p></article></div></section>
  </div>;
}
