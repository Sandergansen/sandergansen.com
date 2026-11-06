// Public identifiers only; no secrets. GA4 and other tags are managed inside GTM.
export const analyticsConfig = {
  ga4MeasurementId: '', // Do not also install direct GA4 when GTM is configured.
  gtmContainerId: 'GTM-WKBKX9K3',
  // When GTM is configured, GA4 must be configured inside GTM, not also loaded directly.
  // Our GTM container gate requires BOTH analytics and marketing consent.
  gtmRequiresMarketingConsent: true,
} as const
