import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { BookOpen, BookOpenText, ChevronDown, CircleUserRound, Headphones, Menu, PenLine, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppDownloadBanner } from '../components/AppDownloadBanner';
import { InterfaceLanguageSelect, LearningLanguageSelect } from '../components/LanguageSelectors';

export function AppShell() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <div className="user-app">
    <a className="skip-link" href="#page-content">{t('common.skip')}</a>
    <header className="site-header">
      <div className="header-inner">
        <NavLink to="/" className="wordmark" aria-label={t('brand')} onClick={closeMenu}><span className="wordmark-symbol">L</span><span>{t('brand')}<small>LANGUAGE LEARNING</small></span></NavLink>
        <button className="mobile-nav-toggle" aria-label={menuOpen ? t('common.close') : t('common.menu')} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={`main-navigation${menuOpen ? ' main-navigation--open' : ''}`} aria-label={t('common.mainNavigation')}>
          <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => `navigation-link${isActive ? ' is-active' : ''}`}><BookOpen size={17}/>{t('nav.home')}</NavLink>
          <details className="navigation-dropdown"><summary><BookOpenText size={17}/>{t('nav.courses')}<ChevronDown size={14}/></summary><div className="dropdown-menu"><NavLink to="/courses" onClick={closeMenu}>{t('nav.allCourses')}</NavLink><NavLink to="/grammar" onClick={closeMenu}>{t('nav.grammar')}</NavLink><NavLink to="/vocabulary" onClick={closeMenu}>{t('nav.vocabulary')}</NavLink></div></details>
          <NavLink to="/practice" onClick={closeMenu} className={({ isActive }) => `navigation-link${isActive ? ' is-active' : ''}`}><Headphones size={17}/>{t('nav.practice')}</NavLink>
          <NavLink to="/dictionary" onClick={closeMenu} className={({ isActive }) => `navigation-link${isActive ? ' is-active' : ''}`}><BookOpenText size={17}/>{t('nav.dictionary')}</NavLink>
          <NavLink to="/guides" onClick={closeMenu} className={({ isActive }) => `navigation-link${isActive ? ' is-active' : ''}`}><PenLine size={17}/>{t('nav.blog')}</NavLink>
        </nav>
        <div className={`header-tools${menuOpen ? ' header-tools--open' : ''}`}>
          <LearningLanguageSelect compact/><InterfaceLanguageSelect/>
          <NavLink to="/sign-in" onClick={closeMenu} className="profile-button" aria-label={t('common.signIn')}><CircleUserRound size={19}/></NavLink>
          <NavLink to="/sign-in" onClick={closeMenu} className="header-cta">{t('common.getStarted')}</NavLink>
        </div>
      </div>
    </header>
    <main id="page-content"><div className="context-strip"><span className="context-globe">◎</span>{t('home.mobileTip')}</div><div className="page-wrap"><AppDownloadBanner/><Outlet/></div></main>
    <footer className="user-footer"><span>© {t('brand')} · {t('footer.note')}</span><div><a href="#privacy">{t('footer.privacy')}</a><a href="#help">{t('footer.help')}</a></div></footer>
  </div>;
}
