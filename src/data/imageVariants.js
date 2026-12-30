export const imageVariants = {
  "/images/regimpact-walkthrough/clause-comparison.png": {
    "width": 2048,
    "height": 1036,
    "base": "/images/responsive/clause-comparison",
    "webpWidths": [2048]
  },
  "/images/case-studies/triageai/05-prediction-result.png": {
    "width": 2148,
    "height": 1402,
    "base": "/images/responsive/triage-result"
  },
  "/images/case-studies/triageai/01-command-center.png": {
    "width": 2944,
    "height": 1428,
    "base": "/images/responsive/triage-dashboard",
    "webpWidths": [640, 1280, 2944]
  },
  "/images/case-studies/policygpt/01-policygpt-citation-backed-answer.png": {
    "width": 1600,
    "height": 815,
    "base": "/images/responsive/policy-answer"
  }
};

// Reserve the original screenshots' geometry even when there is no alternate encoding.
export const imageDimensions = {
  ...imageVariants,
  '/images/case-studies/policygpt/12-policygpt-upload-workflow.png': { width: 3024, height: 1722 },
  '/images/case-studies/policygpt/04-policygpt-document-registry.png': { width: 3024, height: 1164 },
  '/images/case-studies/policygpt/05-policygpt-document-detail.png': { width: 2994, height: 1718 },
  '/images/case-studies/policygpt/02-policygpt-evidence-confidence-diagnostics.png': { width: 1868, height: 1638 },
  '/images/case-studies/policygpt/03-policygpt-unsupported-answer-fallback.png': { width: 1600, height: 577 },
  '/images/case-studies/policygpt/08-policygpt-confidence-diagnostics.png': { width: 2994, height: 1700 },
  '/images/case-studies/policygpt/06-policygpt-evaluation-overview.png': { width: 1428, height: 1652 },
  '/images/case-studies/policygpt/10-policygpt-system-readiness.png': { width: 2988, height: 1722 },
  '/images/case-studies/product-finder/search-home.webp': { width: 1280, height: 710 },
  '/images/regimpact-walkthrough/change-register.png': { width: 2048, height: 1176 },
  '/images/regimpact-walkthrough/viewer-review.png': { width: 2048, height: 1173 },
  '/images/case-studies/resumeiq/demo-v2.webp': { width: 1440, height: 1180 },
  '/images/case-studies/resumeiq/tailor-plan-v2.webp': { width: 1450, height: 1088 },
  '/images/case-studies/resumeiq/claim-check-blocked-v2.webp': { width: 1200, height: 1153 },
  '/images/case-studies/triageai/03-nlp-review-evidence.png': { width: 1218, height: 1604 },
  '/images/case-studies/triageai/06-clinician-review.png': { width: 1776, height: 1168 },
  '/images/case-studies/triageai/10-pdf-summary.png': { width: 1292, height: 1828 },
  '/images/case-studies/triageai/esi5-calibration.svg': { width: 576, height: 338 },
  '/images/case-studies/triageai/13-system-architecture.png': { width: 3200, height: 2188 },
  '/images/case-studies/triageai/cloud-deployment.svg': { width: 1100, height: 650 }
};
