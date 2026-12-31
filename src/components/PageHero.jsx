import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  children
}) {
  return (
    <section className="page-hero" aria-labelledby="page-hero-title">
      <div className="container">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={crumb.label} className="breadcrumb__item">
                  {idx > 0 && <ChevronRight size={14} aria-hidden="true" />}
                  {isLast || !crumb.to ? (
                    <span aria-current="page" className="breadcrumb__current">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link to={crumb.to}>{crumb.label}</Link>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        <div className="page-hero__content">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 id="page-hero-title" className="page-hero__title">
            {title}
          </h1>
          {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
          {children && <div className="page-hero__actions">{children}</div>}
        </div>
      </div>
    </section>
  );
}
