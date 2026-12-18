import { ChevronRight, House } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export type BreadcrumbItem = { label: string; href?: string };
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { t } = useTranslation();
  return <nav className="breadcrumbs" aria-label="Breadcrumb">
    <Link to="/" aria-label={t('common.breadcrumbHome')}><House size={14}/></Link>
    {items.map((item, index) => <span className="breadcrumb-item" key={`${item.label}-${index}`}>
      <ChevronRight size={13} aria-hidden="true"/>
      {item.href && index < items.length - 1 ? <Link to={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
    </span>)}
  </nav>;
}
