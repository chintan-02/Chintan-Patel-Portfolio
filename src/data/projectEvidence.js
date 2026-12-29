// Public snapshots only. A historical check is not a current service-health signal.
const github = 'https://github.com/chintan-02/';

export const staging = {
  date: '2026-09-02',
  url: github + 'regimpact-ai/actions/runs/33695340705'
};

export const registry = {
  url: github + 'triageai-esi-care-routing/blob/8af95ea72bfe595c4b0789ef352556d84e661bec/model_registry/esi_345_lightgbm_v2/reports/lightgbm_v2_test_metrics.json',
  macroF1: '70.37%',
  esi5F1: '54.70%',
  downgrade: '0.68%',
  count: '215'
};

// Fictional handbook, exact-keyword scoring. Software suite totals are separate.
export const holdout = {
  url: github + 'policygpt-enterprise#evaluation-framework',
  passed: '23/24',
  declined: '4/4'
};

export const checker = {
  url: github + 'resumeiq/blob/main/evals/reports/claimcheck_v3/REPORT.md',
  blocked: '20/20',
  falsePositives: '3/20'
};

export const walkthrough = {
  url: github + 'product-finder-adk-agent/blob/main/backend/eval/conversations.json',
  conversations: '5/5',
  turns: '25/25'
};
