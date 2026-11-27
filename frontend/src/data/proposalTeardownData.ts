import { TeardownConfig } from '@/types/teardown';

export const PROPOSAL_TEARDOWN: TeardownConfig = {
  hero: {
    industryBadge: 'Management Consulting & Advisory Ops',
    headlineStart:
      'How 15–50 Person Consulting Firms Cut RFP & Proposal Assembly From',
    headlineBeforeMetric: '11.5 Hours',
    headlineMiddle: 'to',
    headlineAfterMetric: '25 Minutes',
    subtext:
      "An interactive architectural teardown showing how forward-deployed AI pipelines index your firm's past decks, case studies, and rate cards—turning messy discovery notes and 60-page RFPs into citation-backed, partner-ready proposals without pulling senior consultants off billable client work.",
    sandboxButtonLabel: 'Try Live RFP Sandbox',
    jumpPills: [
      { href: '#workflow-architecture', label: '01 · Before vs. After Flow' },
      { href: '#roi-calculator', label: '02 · Unbilled Time & ROI' },
      { href: '#live-sandbox', label: '03 · Live RFP Sandbox' },
    ],
  },
  workflow: {
    badgeLabel: '01 // Architecture Comparison',
    titlePrefix: '1. Workflow Architecture:',
    titleAccent: 'Before',
    titleSuffix: 'vs. After',
    subtitle:
      'Toggle between manual partner/consultant assembly and an embedded Zovixe synthesis engine. Click any stage below to inspect its inputs, outputs, and guardrails.',
    modes: {
      before: {
        toggleLabel: 'Before: Manual Grind (11.5 hrs)',
        badgeText: 'Manual Grind',
        totalMinutes: 690,
        summaryLead: 'Total Non-Billable Drain: 11.5 hours per proposal',
        summaryHighlights: [
          'Slower pitch turnaround',
          'Partners pulled off active client work',
          'Mismatched templates & rate-card risk',
        ],
        steps: [
          {
            id: 'prop-before-1',
            step: 'STAGE 01 // DECONSTRUCTION',
            title: 'Manual RFP Reading & Question Matrix',
            desc: 'Senior consultant spends hours reading a 50-page RFP PDF and copying evaluation criteria and mandatory questions into Excel.',
            metric: '150 mins unbilled reading',
            bad: true,
            durationMinutes: 150,
            owner: 'Senior Consultant',
            inputs: ['50–60 page RFP PDF', 'Procurement compliance annex', 'Discovery call notes'],
            outputs: ['Manual Excel question matrix', 'Ad-hoc scope bullet list'],
            systemNote:
              'Mandatory criteria buried in appendices are easily missed during manual skimming.',
          },
          {
            id: 'prop-before-2',
            step: 'STAGE 02 // KNOWLEDGE HUNT',
            title: 'Slacking Partners for Old Decks & Bios',
            desc: "Team digs through SharePoint folders and pings partners on Slack asking 'Who did that logistics project in 2024?'",
            metric: '180 mins hunting files',
            bad: true,
            durationMinutes: 180,
            owner: 'Proposal Lead / Associates',
            inputs: ['Nested SharePoint folders', 'Slack/Teams partner threads', 'Outdated CV docs'],
            outputs: ['Fragmented slide snippets', 'Unverified project metrics'],
            systemNote:
              'Institutional IP sits trapped in past winning decks with no semantic search or citation lineage.',
          },
          {
            id: 'prop-before-3',
            step: 'STAGE 03 // DRAFTING',
            title: 'Stitching Boilerplate & Pricing Tables',
            desc: 'Associates manually rewrite methodology sections, team CVs, and day-rate spreadsheets from three mismatched templates.',
            metric: '240 mins manual drafting',
            bad: true,
            durationMinutes: 240,
            owner: 'Consulting Associates',
            inputs: ['3 mismatched slide templates', 'Copy-pasted case studies', 'Manual Excel rate card'],
            outputs: ['Draft Word / PPTX deck', 'Unchecked commercial pricing sheet'],
            systemNote:
              'Manual rate-card copy-pasting risks margin errors, fee-cap breaches, and inconsistent staffing days.',
          },
          {
            id: 'prop-before-4',
            step: 'STAGE 04 // RED-TEAM REVIEW',
            title: 'Late-Night Partner Polish & Compliance Check',
            desc: 'Partner catches missing ISO compliance language or inconsistent day rates 2 hours before submission deadline.',
            metric: '120 mins partner crunch',
            bad: true,
            durationMinutes: 120,
            owner: 'Managing / Delivery Partner',
            inputs: ['Late-stage proposal draft', 'Last-minute compliance fixes'],
            outputs: ['Rushed final PDF', 'Pulled partner billable hours'],
            systemNote:
              'Partners spend high-value evenings fixing formatting and compliance instead of sharpening win themes.',
          },
        ],
      },
      after: {
        toggleLabel: 'After: Zovixe Engine (25 mins)',
        badgeText: 'Zovixe Synthesis Engine',
        totalMinutes: 25,
        summaryLead: 'Total Automated Cycle: ~25 minutes per proposal',
        summaryHighlights: [
          "100% grounded in your firm's IP",
          'Zero public LLM training',
          'Same-day partner turnaround',
        ],
        steps: [
          {
            id: 'prop-after-1',
            step: 'STAGE 01 // PARSING',
            title: 'Automated RFP & Transcript Extraction',
            desc: 'Pipeline ingests RFP PDFs and call transcripts, extracting every deliverable, deadline, scoring weight, and compliance clause.',
            metric: '30 seconds compute time',
            bad: false,
            durationMinutes: 0.5,
            owner: 'RFP Ingestion Worker',
            inputs: ['RFP PDF / DOCX bundle', 'Zoom / Teams discovery transcript'],
            outputs: ['Structured requirement matrix', 'Deadline & fee-cap constraints'],
            systemNote:
              'Every mandatory scoring weight and compliance attestation is extracted into a verifiable checklist.',
          },
          {
            id: 'prop-after-2',
            step: 'STAGE 02 // PRIVATE RAG',
            title: 'Citation-Backed Case & CV Retrieval',
            desc: "Queries your firm's private vector index of past winning proposals, anonymized metrics, and consultant bios with exact source links.",
            metric: '20 seconds retrieval',
            bad: false,
            durationMinutes: 0.35,
            owner: 'Private SharePoint / Drive Index',
            inputs: ['Extracted scope requirements', 'Firm-wide proposal & CV corpus'],
            outputs: ['Ranked case studies (% match)', 'Verified Lead Architect CVs + citations'],
            systemNote:
              'Zero hallucinated credentials—every outcome figure links back to the source SharePoint/Drive file.',
          },
          {
            id: 'prop-after-3',
            step: 'STAGE 03 // ASSEMBLY',
            title: 'Structured Draft & Rate-Card Scoping',
            desc: 'Generates a 90%-complete proposal draft mapped to your exact Word/Slide template plus a day-rate workstream pricing model.',
            metric: '4 mins automated synthesis',
            bad: false,
            durationMinutes: 4,
            owner: 'Zovixe Synthesis Engine',
            inputs: ['Matched IP assets', 'Firm Word/PPTX template', 'Approved day-rate matrix'],
            outputs: ['Populated proposal draft', 'Fee-cap validated workstream budget'],
            systemNote:
              'Deterministic rate-card rules verify blended team totals against client fee caps before partner review.',
          },
          {
            id: 'prop-after-4',
            step: 'STAGE 04 // PARTNER STRATEGY',
            title: 'Strategic Win-Theme & Edge-Case Review',
            desc: 'Partner focuses exclusively on executive positioning, pricing margin, and flagged compliance gaps—shipping same-day.',
            metric: '20 mins high-leverage review',
            bad: false,
            durationMinutes: 20,
            owner: 'Engagement Partner',
            inputs: ['90%-complete draft', 'Flagged SLA / staffing alerts'],
            outputs: ['Partner-approved winning proposal', 'Same-day client submission'],
            systemNote:
              'Partners review flagged risks and executive narrative only—preserving billable delivery bandwidth.',
          },
        ],
      },
    },
  },
  roi: {
    badgeLabel: '02 // Unbilled Bandwidth & Payback Model',
    titlePrefix: '2. Unbilled Partner Time &',
    titleAccent: 'ROI',
    titleSuffix: 'Calculator',
    subtitle:
      "Adjust the sliders or select a firm profile to reflect your firm's monthly pitch volume and blended consultant rate.",
    volumeSlider: {
      label: 'RFPs / Proposals Submitted per Month',
      unitSingular: 'proposal',
      unitPlural: 'proposals',
      min: 2,
      max: 40,
      step: 1,
      defaultValue: 10,
      ticks: ['2 / mo', '20 / mo', '40 / mo'],
    },
    hoursSlider: {
      label: 'Average Non-Billable Hours per Proposal',
      unitSingular: 'hr',
      unitPlural: 'hrs',
      min: 3,
      max: 30,
      step: 0.5,
      defaultValue: 11.5,
      ticks: ['3.0 hrs', '16.5 hrs', '30.0 hrs'],
    },
    rateSlider: {
      labelPrefix: 'Blended Partner / Senior Consultant Rate',
      min: 80,
      max: 450,
      step: 5,
      defaultValue: 185,
    },
    automatedHours: 0.42,
    automatedLabel: '25 mins (0.42 hrs)',
    minPaybackDays: 0.4,
    presets: [
      {
        id: 'boutique-consulting',
        label: '15-Person Boutique',
        sublabelTemplate: '5 pitches/mo · {currency}155/hr',
        volume: 5,
        hours: 9.5,
        rate: 155,
      },
      {
        id: 'midsize-advisory',
        label: '25–35 Person Advisory',
        sublabelTemplate: '10 pitches/mo · {currency}185/hr',
        volume: 10,
        hours: 11.5,
        rate: 185,
      },
      {
        id: 'scale-consulting',
        label: '50-Person Consulting Firm',
        sublabelTemplate: '22 pitches/mo · {currency}240/hr',
        volume: 22,
        hours: 14.0,
        rate: 240,
      },
    ],
    hoursRecoveredSub: 'Converts non-billable pitch admin back into client delivery',
    capacityLabel: 'Annual Billable Capacity Unlocked',
    monthlyCapacitySubSuffix: '/month in recovered senior bandwidth',
    auditServicePrefix: 'RFP & Proposal Engine Audit',
  },
  sandbox: {
    badgeLabel: '03 // Live RFP & Scope Synthesis',
    titlePrefix: '3. Live Pipeline Sandbox:',
    titleAccent: 'RFP',
    titleSuffix: 'Requirement & Scope Synthesis',
    subtitle:
      'Select a raw client brief or RFP excerpt and run the knowledge-base retrieval & scope generator to inspect matched internal assets, pricing checks, and partner briefing notes.',
    runButtonLabel: 'Synthesize Proposal Spec →',
    runningButtonLabel: 'Synthesizing Spec...',
    rawPaneTitle: 'Raw Client RFP / Discovery Transcript',
    outputPaneTitle: 'Structured Scope, Matched Cases & Risk Flags',
    idleDescription:
      'Click "Synthesize Proposal Spec" to inspect extracted deliverables, matched internal case studies, and scope risks.',
    pipelineSteps: [
      'Parsing RFP deliverables, fee caps & evaluation criteria...',
      'Querying private SharePoint / Drive vector index...',
      'Validating blended day-rate model & compliance checks...',
    ],
    packets: [
      {
        id: 'erp-advisory-rfp',
        buttonLabel: 'Sample A: Supply Chain ERP Advisory RFP',
        shortLabel: 'Sample A · ERP Advisory RFP',
        sourceMeta: 'PDF / Call Notes',
        executionTimeLabel: 'Completed in 1.6s',
        raw: `RFP #2026-08: Northstar Consumer Goods Ltd
OBJECTIVE: 10-week operational readiness & vendor selection for multi-warehouse ERP migration across 3 UK distribution centers.
MANDATORY CRITERIA:
- Must provide 2 FMCG/supply-chain case studies from the past 36 months.
- Fixed-fee cap: £65,000 ex-VAT.
- Require ISO 27001 attestation & named Lead Architect CV.
- Submission deadline: Friday 17:00 GMT.`,
        structuredFields: {
          client: 'Northstar Consumer Goods Ltd',
          workstreams_extracted: [
            'Phase 1 (Weeks 1-3): Warehouse WMS/ERP process mapping (3 sites)',
            'Phase 2 (Weeks 4-7): Vendor RFP scoring & TCO modeling',
            'Phase 3 (Weeks 8-10): Board sign-off & implementation roadmap',
          ],
          matched_internal_assets: [
            '[MATCH 96%] Case_Study_AlbionFoods_ERP_2025.pptx (Cut stockout rate 28%)',
            '[MATCH 91%] Case_Study_KestrelRetail_WMS_2024.pdf (12-week rollout)',
            '[MATCH 98%] CV_Marcus_Vane_Principal_ERP_Architect.docx',
          ],
        },
        checksHeading: 'pricing_and_risk_checks',
        checks: [
          {
            id: 'erp-chk-1',
            severity: 'pass',
            tag: 'MATCH 96%',
            message: 'Case_Study_AlbionFoods_ERP_2025.pptx (Cut stockout rate 28%)',
            fieldRef: 'SharePoint/CaseStudies/FMCG',
          },
          {
            id: 'erp-chk-2',
            severity: 'pass',
            tag: 'MATCH 91%',
            message: 'Case_Study_KestrelRetail_WMS_2024.pdf (12-week rollout)',
            fieldRef: 'SharePoint/CaseStudies/SupplyChain',
          },
          {
            id: 'erp-chk-3',
            severity: 'pass',
            tag: 'PASS',
            message:
              'Standard 10-week blended team rate = £61,400 (Within £65k cap, 5.5% buffer)',
            fieldRef: 'RateCard_FY26_v3.xlsx',
          },
          {
            id: 'erp-chk-4',
            severity: 'warn',
            tag: 'ACTION',
            message: 'Attach Appendix C: ISO 27001 Certificate (Expires Nov 2027 - valid)',
            fieldRef: 'Compliance/ISO27001_Cert.pdf',
          },
        ],
        nextActionLabel: 'submission_target',
        nextAction:
          'Drafted 18-slide Northstar RFP response deck with Marcus Vane CV & Appendix C staged for Friday 17:00 GMT',
        draftTabLabel: 'Partner Pitch Note',
        draftSubject:
          'Proposal Response: 10-Week Multi-Warehouse ERP Readiness & Vendor Selection — Northstar Consumer Goods',
        draftBody: `Northstar Procurement & Operations Committee,

Thank you for inviting us to submit on RFP #2026-08 across your three UK distribution centers.

Enclosed is our structured 10-week readiness and vendor-selection proposal led by Principal ERP Architect Marcus Vane, anchored on a fixed fee of £61,400 ex-VAT (within your £65,000 cap):
• Phase 1 (Weeks 1–3): On-site WMS/ERP process mapping across all 3 distribution centers
• Phase 2 (Weeks 4–7): Objective vendor RFP scoring & 5-year TCO modeling
• Phase 3 (Weeks 8–10): Board sign-off & de-risked implementation roadmap

We have included two recent FMCG/supply-chain case studies (Albion Foods, 28% stockout reduction; Kestrel Retail, 12-week WMS rollout) alongside our current ISO 27001 attestation in Appendix C.`,
        auditTrail: [
          {
            timestamp: '00:00.18',
            stage: 'RFP PARSE',
            detail:
              'Extracted 3 workstreams, £65,000 fee cap, ISO 27001 requirement, and Friday 17:00 GMT deadline',
          },
          {
            timestamp: '00:00.74',
            stage: 'PRIVATE RAG',
            detail:
              'Retrieved 2 FMCG/WMS case studies (96%, 91% match) + Marcus Vane Principal CV (98%)',
          },
          {
            timestamp: '00:01.21',
            stage: 'RATE CHECK',
            detail:
              'Calculated 10-week blended sprint at £61,400 ex-VAT (5.5% contingency inside £65k cap)',
          },
          {
            timestamp: '00:01.60',
            stage: 'DECK STAGED',
            detail:
              'Populated proposal template & flagged Appendix C ISO 27001 certificate attachment',
          },
        ],
      },
      {
        id: 'pe-odd-brief',
        buttonLabel: 'Sample B: PE Post-Merger Ops Due Diligence Brief',
        shortLabel: 'Sample B · PE ODD/CDD',
        sourceMeta: 'Discovery Call Notes',
        executionTimeLabel: 'Completed in 1.5s',
        raw: `DISCOVERY CALL NOTES: Alderbrook Capital Partners (Private Equity)
TARGET: Bolt-on acquisition of a £14M ARR B2B SaaS & managed services business.
SCOPE REQUESTED:
- 3-week Commercial & Operational Due Diligence (CDD/ODD) before IC vote.
- Audit customer churn cohorts, engineering delivery bottlenecks, and gross margin by product line.
- Deliver 30-slide Investment Committee readout + Excel databook.`,
        structuredFields: {
          client: 'Alderbrook Capital Partners',
          engagement_type: '3-Week Accelerated Buy-Side ODD/CDD Sprint',
          deliverables_mapped: [
            'Net Revenue Retention (NRR) & cohort churn decomposition',
            'Delivery headcount utilization & gross margin bridge',
            '100-day post-close value creation plan (30-slide IC deck)',
          ],
          matched_internal_assets: [
            '[MATCH 95%] Template_PE_IC_Readout_v4.pptx',
            '[MATCH 89%] Case_Study_VanguardPE_SaaS_ODD_2025.pdf',
          ],
        },
        checksHeading: 'pricing_and_risk_checks',
        checks: [
          {
            id: 'pe-chk-1',
            severity: 'pass',
            tag: 'MATCH 95%',
            message: 'Template_PE_IC_Readout_v4.pptx (30-slide IC framework)',
            fieldRef: 'SharePoint/Templates/PrivateEquity',
          },
          {
            id: 'pe-chk-2',
            severity: 'pass',
            tag: 'MATCH 89%',
            message: 'Case_Study_VanguardPE_SaaS_ODD_2025.pdf',
            fieldRef: 'SharePoint/CaseStudies/PE_ODD',
          },
          {
            id: 'pe-chk-3',
            severity: 'warn',
            tag: 'WARN',
            message: '3-week turnaround requires 2 Senior Associates + 1 Data Analyst full-time',
            fieldRef: 'Resource_Planner_Q4',
          },
          {
            id: 'pe-chk-4',
            severity: 'warn',
            tag: 'FLAG',
            message: 'Confirm clean-room VDR access date before locking 21-day SLA',
            fieldRef: 'Engagement_SLA_Clause_4.2',
          },
        ],
        nextActionLabel: 'submission_target',
        nextAction:
          'Prepared 3-week ODD/CDD scope & IC readout skeleton; flagged staffing allocation & VDR access dependency',
        draftTabLabel: 'Partner Pitch Note',
        draftSubject:
          'Alderbrook Capital Partners — 3-Week Accelerated ODD/CDD Scope & IC Readout Plan',
        draftBody: `Dear Alderbrook Deal Team,

Following our discovery call, we have structured a 3-week accelerated Buy-Side Commercial & Operational Due Diligence sprint tailored to your £14M ARR bolt-on target ahead of Investment Committee:

1. Cohort Churn & NRR Decomposition: Product-line retention, contraction drivers, and managed-services attachment analysis.
2. Delivery Utilization & Gross Margin Bridge: Engineering/services capacity bottlenecks and unit-margin levers.
3. IC Readout & Databook: 30-slide Investment Committee deck + audit-ready Excel databook + 100-day value creation plan.

To protect the 21-day SLA, we have earmarked 2 Senior Associates and 1 Data Analyst full-time—pending confirmation of your clean-room VDR opening date.`,
        auditTrail: [
          {
            timestamp: '00:00.14',
            stage: 'CALL PARSE',
            detail:
              'Mapped £14M ARR SaaS/services target, 3-week IC timeline, and 30-slide + databook deliverables',
          },
          {
            timestamp: '00:00.69',
            stage: 'PRIVATE RAG',
            detail:
              'Matched PE IC Readout v4 template (95%) and Vanguard PE SaaS ODD case study (89%)',
          },
          {
            timestamp: '00:01.18',
            stage: 'STAFFING & SLA',
            detail:
              'Flagged full-time 2 Senior Associate + 1 Analyst allocation and VDR access SLA dependency',
          },
          {
            timestamp: '00:01.50',
            stage: 'SCOPE READY',
            detail: 'Generated partner executive brief and IC deck outline for final margin review',
          },
        ],
      },
    ],
  },
  cta: {
    heading: "Want to Deploy This on Your Firm's Past Decks & Case Studies?",
    descriptionLead: 'Start with a',
    descriptionBold: 'Fixed-Scope $999 AI Operations Audit & Architecture Blueprint',
    descriptionTail:
      '. We map your SharePoint/Drive repository, test retrieval accuracy on your historical proposals, and hand you a fixed-price implementation spec with zero external data leakage.',
    guaranteeNote:
      '100% Guarantee: Your $999 audit fee is credited in full toward your implementation sprint.',
    defaultModalService: 'RFP & Proposal Automation Audit',
    modalSubmitService: 'Fixed-Scope $999 AI Operations Audit & Architecture Blueprint (RFP Engine)',
  },
};
