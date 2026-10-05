/**
 * Lead Attribution & Provenance Utility
 * Tracks referral traffic, search engines, campaign UTMs, landing pages,
 * and maintains first-touch session persistence.
 */

export interface AttributionData {
  source: string;
  medium?: string;
  campaign?: string;
  referrer_url?: string;
  landing_page: string;
  conversion_point?: string;
  initial_action?: string;
}

const STORAGE_KEY = 'zovixe_lead_attribution_v1';

/**
 * Classifies an incoming referrer URL into human-readable source and medium.
 */
export function parseReferrer(referrer: string): { source: string; medium: string } {
  if (!referrer || referrer.trim() === '') {
    return { source: 'direct', medium: 'direct' };
  }

  try {
    const url = new URL(referrer);
    const host = url.hostname.toLowerCase();

    // Check if internal referrer (e.g. browsing between pages on zovixe)
    if (typeof window !== 'undefined' && url.host === window.location.host) {
      return { source: 'direct', medium: 'direct' };
    }

    // Search Engines (Organic SERPs)
    if (host.includes('google.') || host === 'www.google.com') {
      return { source: 'google_serp', medium: 'organic' };
    }
    if (host.includes('bing.com')) {
      return { source: 'bing_serp', medium: 'organic' };
    }
    if (host.includes('duckduckgo.com')) {
      return { source: 'duckduckgo', medium: 'organic' };
    }
    if (host.includes('ecosia.org')) {
      return { source: 'ecosia', medium: 'organic' };
    }
    if (host.includes('yahoo.com')) {
      return { source: 'yahoo', medium: 'organic' };
    }

    // Social & Professional Networks
    if (host.includes('linkedin.com') || host.includes('lnkd.in')) {
      return { source: 'linkedin', medium: 'social' };
    }
    if (host.includes('twitter.com') || host.includes('x.com') || host.includes('t.co')) {
      return { source: 'twitter_x', medium: 'social' };
    }
    if (host.includes('facebook.com') || host.includes('fb.com')) {
      return { source: 'facebook', medium: 'social' };
    }
    if (host.includes('instagram.com')) {
      return { source: 'instagram', medium: 'social' };
    }
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      return { source: 'youtube', medium: 'video' };
    }
    if (host.includes('github.com')) {
      return { source: 'github', medium: 'developer_referral' };
    }

    // Default to domain referral
    const cleanDomain = host.replace(/^www\./, '');
    return { source: cleanDomain, medium: 'referral' };
  } catch {
    return { source: 'referral', medium: 'referral' };
  }
}

/**
 * Initializes and retrieves first-touch attribution preserved across page views in this session.
 */
export function getAttributionContext(options: {
  conversionPoint?: string;
  initialAction?: string;
} = {}): AttributionData {
  if (typeof window === 'undefined') {
    return {
      source: 'direct',
      medium: 'direct',
      landing_page: '/',
      conversion_point: options.conversionPoint,
      initial_action: options.initialAction,
    };
  }

  // Check if first-touch attribution was already saved in this session
  try {
    const cached = window.sessionStorage.getItem(STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as AttributionData;
      return {
        ...parsed,
        landing_page: window.location.pathname + (window.location.search || ''),
        conversion_point: options.conversionPoint || parsed.conversion_point,
        initial_action: options.initialAction || parsed.initial_action,
      };
    }
  } catch {
    // sessionStorage not accessible, proceed with current values
  }

  // Parse current URL parameters for UTM overrides
  const urlParams = new URLSearchParams(window.location.search);
  const utmSource = urlParams.get('utm_source');
  const utmMedium = urlParams.get('utm_medium');
  const utmCampaign = urlParams.get('utm_campaign');

  const docReferrer = document.referrer;
  const parsedReferrer = parseReferrer(docReferrer);

  const source = utmSource || parsedReferrer.source;
  const medium = utmMedium || parsedReferrer.medium;
  const campaign = utmCampaign || undefined;
  const landingPage = window.location.pathname + (window.location.search || '');

  const attribution: AttributionData = {
    source,
    medium,
    campaign,
    referrer_url: docReferrer || undefined,
    landing_page: landingPage,
    conversion_point: options.conversionPoint,
    initial_action: options.initialAction,
  };

  // Cache in sessionStorage for subsequent navigation
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // ignore
  }

  return attribution;
}
