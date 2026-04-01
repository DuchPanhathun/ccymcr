'use client';

import { useState, useEffect } from 'react';

export const IMPACT_SECTION_VISIBILITY_EVENT = 'ccymcr-impact-section-visibility';

export function broadcastImpactSectionNavVisible(isVisible: boolean) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(IMPACT_SECTION_VISIBILITY_EVENT, { detail: { visible: isVisible } })
  );
}

/** null while loading; then whether the impact metrics block is shown to visitors. */
export function useImpactSectionVisibleToPublic() {
  const [visible, setVisible] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/impact-metrics');
        if (!cancelled && res.ok) {
          const data = await res.json();
          setVisible(data.heading?.is_visible !== false);
        } else if (!cancelled) {
          setVisible(true);
        }
      } catch {
        if (!cancelled) setVisible(true);
      }
    })();

    const onVisibility = (e: Event) => {
      const ce = e as CustomEvent<{ visible?: boolean }>;
      if (typeof ce.detail?.visible === 'boolean') {
        setVisible(ce.detail.visible);
      }
    };
    window.addEventListener(IMPACT_SECTION_VISIBILITY_EVENT, onVisibility);
    return () => {
      cancelled = true;
      window.removeEventListener(IMPACT_SECTION_VISIBILITY_EVENT, onVisibility);
    };
  }, []);

  return visible;
}
