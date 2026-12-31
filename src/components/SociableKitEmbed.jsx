import { useEffect, useRef } from 'react';
import { MessageSquareQuote, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';

export function isSociableKitConfigured() {
  const sk = siteConfig.sociableKit;
  if (!sk || !sk.enabled) return false;
  const hasJsEmbed = Boolean(sk.embedClass && sk.embedId && sk.scriptSrc);
  const hasIframe = Boolean(sk.iframeSrc);
  return hasJsEmbed || hasIframe;
}

export function ReviewsEmptyState({ compact = false }) {
  return (
    <div className={`reviews-empty ${compact ? 'reviews-empty--compact' : ''}`}>
      <div className="reviews-empty__stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} size={compact ? 20 : 24} strokeWidth={1.6} />
        ))}
      </div>

      <div className="reviews-empty__icon" aria-hidden="true">
        <MessageSquareQuote size={compact ? 26 : 32} strokeWidth={1.7} />
      </div>

      <h3 className="reviews-empty__title">Be the first to share your experience!</h3>
      <p className="reviews-empty__text">
        We only display genuine reviews from real guests — never fabricated ratings or sample
        testimonials.
        {!compact && (
          <>
            {' '}
            Once the official SociableKIT embed code is added to{' '}
            <code>src/config/siteConfig.js</code>, verified customer reviews will appear right here
            with customer names and star ratings.
          </>
        )}
      </p>
    </div>
  );
}

export default function SociableKitEmbed({ compact = false }) {
  const containerRef = useRef(null);
  const sk = siteConfig.sociableKit;
  const configured = isSociableKitConfigured();
  const useJsEmbed = Boolean(sk?.embedClass && sk?.embedId && sk?.scriptSrc);

  useEffect(() => {
    if (!configured || !useJsEmbed || typeof document === 'undefined') return;
    const target = containerRef.current;
    if (!target) return;

    const widgetDiv = document.createElement('div');
    widgetDiv.className = sk.embedClass;
    widgetDiv.setAttribute('data-embed-id', sk.embedId);
    target.innerHTML = '';
    target.appendChild(widgetDiv);

    const script = document.createElement('script');
    script.src = sk.scriptSrc;
    script.defer = true;
    script.async = true;
    target.appendChild(script);

    return () => {
      if (target) {
        target.innerHTML = '';
      }
    };
  }, [configured, useJsEmbed, sk?.embedClass, sk?.embedId, sk?.scriptSrc]);

  if (!configured) {
    return <ReviewsEmptyState compact={compact} />;
  }

  return (
    <div className={`sociablekit-shell ${compact ? 'sociablekit-shell--compact' : ''}`}>
      {sk.sourceLabel && (
        <p className="sociablekit-shell__source">
          Showing genuine reviews connected via SociableKIT — {sk.sourceLabel}
        </p>
      )}
      {useJsEmbed ? (
        <div ref={containerRef} className="sociablekit-mount" />
      ) : (
        <iframe
          title={`Customer Reviews for ${siteConfig.brandName}`}
          src={sk.iframeSrc}
          className="sociablekit-iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}
