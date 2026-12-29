// Public snapshots only. A historical check is not a current service-health signal.
const github = 'https://github.com/chintan-02/';

export const staging = {
  date: '2026-09-02',
  url: github + 'regimpact-ai/actions/runs/33695340705'
};

const triageSource = github + 'triageai-esi-care-routing/blob/8af95ea72bfe595c4b0789ef352556d84e661bec/';

// Safety-tuned notebook test snapshot. The model card describes an earlier experiment.
export const registry = {
  url: triageSource + 'model_registry/esi_345_lightgbm_v2/reports/lightgbm_v2_test_metrics.json',
  cardUrl: triageSource + 'docs/model_card.md',
  comparisonUrl: triageSource + 'model_artifacts/experiments_archive/validation/final_model_comparison_v3.csv',
  notebookUrl: triageSource + 'notebooks/FINAL_SOURCE_OF_TRUTH/ESI_345_FINAL_DEPLOYMENT_LIGHTGBM_V2_SAFETY_TUNED_FINAL_VERDICT_CHECKED.ipynb',
  predictionUrl: triageSource + 'app/backend/services/prediction_service.py',
  accuracy: '78.32%',
  weightedF1: '78.88%',
  testSize: '51,462',
  trueEsi3: '31,591',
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
