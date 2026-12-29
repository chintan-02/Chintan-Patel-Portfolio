// Slot numbers are grid coordinates, never step numbers. Edges carry both
// the short printed verb and the longer reading for compact and audio use.
export const maps = {
  regimpact: {
    title: 'RegImpact AI',
    context: 'Azure staging design',
    note: 'Hybrid search finds source sections. A separate token-overlap rule ranks controls. Only an authorized reviewer can record the decision.',
    detail: 'Component responsibilities',
    nodes: [
      [1,'monitor','Next.js analyst console','Analysts inspect changes and submit a rationale.'],
      [2,'server','FastAPI','Checks the tenant, reviewer role and revision.','key'],
      [5,'database','PostgreSQL + pgvector','Sections, audit history, work leases and the outbox.','store'],
      [4,'clock','Scheduled jobs','The scheduler claims sources. The dispatcher publishes pending events.'],
      [7,'layers','Redis','Queues source checks and ingestion work.'],
      [8,'cpu','Dramatiq workers','Fetch sources, process versions and retry failed jobs.'],
      [9,'archive','Blob Storage','Holds immutable source documents.','store'],
      [3,'activity','Azure telemetry','Application Insights and Log Analytics correlate traces and logs.']
    ],
    edges: [
      [1,2,'API call','Calls'],
      [2,3,'Traces','Exports API telemetry to','trace'],
      [2,5,'Read / commit','Reads and writes','both'],
      [4,5,'Outbox','Manages the outbox in','both'],
      [4,7,'Enqueue','Publishes jobs to','async'],
      [7,8,'Deliver','Delivers queued jobs to','async'],
      [8,5,'Claim / save','Claims jobs and saves results in','both'],
      [8,9,'Files','Writes and reads files in','both']
    ],
    legend:6
  },
  triageai: {
    title: 'TriageAI',
    context: 'SAIT team demo · synthetic input only',
    note: 'The Doctor role can override a suggestion. Below the offline threshold, the API may still select ESI 5. This educational demo has no clinical validation.',
    nodes: [
      [1,'monitor','React intake','A clinician confirms the intake and reviews the suggestion.'],
      [2,'server','FastAPI','Authenticates sessions and checks review permissions.','key'],
      [3,'database','PostgreSQL','Stores assessments, predictions, reviews and audit events.','store'],
      [5,'cpu','Prediction service','Uses the same intake for inference and safety checks.'],
      [4,'sliders','Feature builder','Aligns confirmed fields with the model schema.'],
      [7,'chart','LightGBM','Scores ESI levels 3, 4 and 5.'],
      [6,'shield','Safety rules','Check intake fields independently of class scores.'],
      [9,'flag','Rule outcome','Reports whether any safety rule fired.'],
      [8,'split','Suggested ESI','Use ESI 2 on a trigger. Otherwise retain the API selection.','key']
    ],
    edges: [
      [1,2,'Review','Exchanges decisions with','both'],
      [2,3,'Records','Reads and saves records in','both'],
      [2,5,'Predict / return','Requests a suggestion from','both'],
      [5,4,'Intake','Sends intake to'],
      [5,6,'Intake','Sends intake to'],
      [4,7,'Features','Supplies aligned inputs to'],
      [6,9,'Evaluate','Determines the'],
      [7,8,'Scores','Sends class scores for'],
      [9,8,'Trigger','Can change the'],
      [8,5,'Return','Returns the suggestion to']
    ]
  },
  policygpt: {
    title:'PolicyGPT Enterprise',
    context:'Local Docker release',
    note:'Next.js forwards uploads and questions to FastAPI. If the provider is unavailable after the evidence check passes, the system can return citations alone.',
    detail:'Processing Pipeline',
    nodes: [
      [2,'file','Upload service','Validates the PDF and registers its identity.'],
      [1,'database','Document registry','PostgreSQL tracks lifecycle. File storage keeps the original PDF.','store'],
      [3,'layers','Passage indexing','Chunks by page and embeds passages locally.'],
      [9,'search','Question retrieval','Embeds each question locally and searches the index.'],
      [6,'database','ChromaDB','Returns matching passages with page references.','store'],
      [5,'split','Evidence gate','Checks direct support, coverage and consistency.','key'],
      [4,'shield','Refusal','Declines an unsupported question before generation.'],
      [8,'cpu','Optional generation','Uses the question and cited passages. The model can still decline.'],
      [7,'file','Cited answer','Returns supported text with page references.']
    ],
    edges:[
      [2,1,'Register','Stores the file and metadata via'],
      [2,3,'Pages','Supplies extracted text to'],
      [3,6,'Index vectors','Indexes vectors in'],
      [6,5,'Passages','Returns matching passages to'],
      [5,4,'Weak','Routes insufficient support to'],
      [5,8,'Supported','Allows supported requests through to'],
      [8,7,'Answer','Can produce a'],
      [9,6,'Query vector','Queries the vectors in']
    ]
  },
  resumeiq: {
    title:'ResumeIQ',
    context:'Vercel · Cloud Run',
    note:'The candidate selects cited evidence before requesting a draft. Editing the result clears approval eligibility until the exact text passes a fresh check.',
    detail:'Data Flow',
    nodes: [
      [1,'monitor','Next.js','Server routes limit request size and rate.'],
      [2,'server','FastAPI','Handles upload, fit map, rewrite and check requests.','key'],
      [3,'file','Document reader','Reads files in memory and masks contact details.'],
      [6,'search','Evidence matcher','Matches posting requirements to exact spans using rules.'],
      [5,'pen','Drafting','Uses cited lines. Optional Claude drafting can retry once before a rules fallback.'],
      [8,'shield','Claim check','Checks scope, tools, numbers and ownership against cited lines.'],
      [9,'flag','Blocked draft','The candidate can revise and request another check.'],
      [7,'check','Approval token','Enables approval for this text only.'],
      [4,'user','Candidate','Chooses evidence and approves the checked wording.','key']
    ],
    edges:[
      [1,2,'Proxy','Proxies requests to','both'],
      [2,3,'Upload','Passes uploads to'],
      [3,6,'Resume text','Supplies document text to'],
      [6,5,'Citations','Provides selected spans for'],
      [4,1,'Edit / approve','Reviews and approves in','both'],
      [2,5,'Rewrite','Invokes'],
      [5,8,'Check draft','Submits a draft to'],
      [8,7,'Pass','Pass issues an'],
      [7,4,'Via Next.js','Enables approval by the'],
      [8,9,'Fail','Failure leaves a']
    ]
  },
  finder:{
    title:'Product Finder AI Agent',
    context:'Conversational search · Cloud Run',
    note:'The shopper can accept an offer or set a different cap. The accept button goes straight to FastAPI for a fresh check. Fixed catalogue examples run separately in the browser.',
    detail:'Agent Workflow',
    nodes: [
      [1,'monitor','React search','Keeps the active filters and sends the latest turn.'],
      [2,'server','FastAPI','Checks the tool result and returns products, filters and any offer.','key'],
      [3,'cpu','One Google ADK agent','Gemini interprets the turn in a temporary session.'],
      [6,'tool','find_products','Receives structured updates, clear fields or a reset.'],
      [9,'search','Python search','Validates merged filters and applies catalogue rules.'],
      [8,'database','Sample catalogue','Local product records include a separate jacket demo.','store'],
      [5,'split','Budget check','On zero matches, try removing only the upper cap.'],
      [4,'user','Shopper','Chooses whether to change the budget.','key']
    ],
    edges:[
      [1,2,'Chat','Exchanges the turn and search results with','both'],
      [2,3,'Turn','Runs a conversational turn through','both'],
      [3,6,'Tool call','Calls the single tool','both'],
      [6,9,'Patch','Sends filter changes to','both'],
      [9,8,'Filter','Filters products in'],
      [2,5,'Offer / accept','Rechecks offers via','both'],
      [5,8,'Find option','Checks for a qualifying alternative in'],
      [4,1,'Consent','Accepts an offer in','both']
    ],
    legend:7
  }
};
