import { useState } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function AppDownloadBanner() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(() => { try { return sessionStorage.getItem('lingua.app-banner-dismissed') === '1'; } catch { return false; } });
  const storeUrl = import.meta.env.VITE_APP_STORE_URL as string | undefined;
  const qrImage = import.meta.env.VITE_APP_QR_SRC as string | undefined;
  if (dismissed) return null;
  return <aside className="app-banner" aria-label={t('banner.title')}>
    <div className="app-banner__icon"><Download size={19}/></div><div className="app-banner__copy"><strong>{t('banner.title')}</strong><span>{t('banner.body')}</span></div>
    {qrImage && storeUrl && <img className="app-banner__qr" src={qrImage} alt=""/>}
    {storeUrl && <a className="app-banner__link" href={storeUrl} target="_blank" rel="noreferrer">{t('common.getStarted')}<ArrowUpRight size={15}/></a>}
    <button className="app-banner__close" aria-label={t('common.close')} onClick={() => { try { sessionStorage.setItem('lingua.app-banner-dismissed', '1'); } catch { /* The banner still closes for this page. */ } setDismissed(true); }}><X size={17}/></button>
  </aside>;
}
