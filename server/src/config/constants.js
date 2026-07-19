export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  SALES: 'sales',
  SUPPORT: 'support',
  CLIENT: 'client',
};

export const LEAD_STAGES = [
  'new',
  'contacted',
  'qualified',
  'proposal_sent',
  'negotiation',
  'won',
  'lost',
];

export const LEAD_SOURCES = [
  'website',
  'meta_ads',
  'google_ads',
  'referral',
  'manual',
  'newsletter_signup',
];

export const SERVICE_CATEGORIES = [
  'full_stack_dev',
  'app_dev',
  'meta_ads',
  'seo_sem',
  'smm',
  'content_marketing',
  'cloud_services',
  'ui_ux',
  'crm_automation',
];

// Lead scoring weights (see services/leadScoring.js)
export const SCORE_WEIGHTS = {
  base: 10,
  hasPhone: 10,
  hasCompany: 10,
  budgetHigh: 30,
  budgetMedium: 15,
  sourceQuality: {
    meta_ads: 20,
    google_ads: 20,
    referral: 25,
    website: 15,
    newsletter_signup: 10,
    manual: 5,
  },
};
