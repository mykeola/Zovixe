import { TeardownConfig } from '@/types/teardown';

export const CALENDLY_URL = 'https://calendly.com/zovixedigital/30min';

export const CLIENT_ONBOARDING_TEARDOWN: TeardownConfig = {
  hero: {
    industryBadge: 'Advisory, Tax & Accounting Ops',
    headlineStart:
      'How 15–50 Person Advisory & Tax Firms Cut Client Onboarding & KYC Review From',
    headlineBeforeMetric: '4.2 Hours',
    headlineMiddle: 'to',
    headlineAfterMetric: '6 Minutes',
    subtext:
      'An interactive architectural teardown showing how forward-deployed AI pipelines extract, cross-verify, and audit unstructured client packets directly inside your existing practice stack—without adding junior headcount or risking client data.',
    sandboxButtonLabel: 'Try Live Sandbox',
    jumpPills: [
      { href: '#workflow-architecture', label: '01 · Before vs. After Flow' },
      { href: '#roi-calculator', label: '02 · Practice ROI Calculator' },
      { href: '#live-sandbox', label: '03 · Live KYC Sandbox' },
    ],
  },
  workflow: {
    badgeLabel: '01 // Architecture Comparison',
    titlePrefix: '1. Workflow Architecture:',
    titleAccent: 'Before',
    titleSuffix: 'vs. After',
    subtitle:
      'Toggle between manual partner/associate handling and an embedded Zovixe extraction pipeline. Click any stage below to inspect its inputs, outputs, and guardrails.',
    modes: {
      before: {
        toggleLabel: 'Before: Manual Ops (4.2 hrs)',
        badgeText: 'Manual Operations',
        totalMinutes: 252,
        summaryLead: 'Total Manual Bottleneck: 4.2 hours per client file',
        summaryHighlights: [
          'High transcription error risk',
          'Senior staff stuck doing admin',
          '4-day engagement sign-off lag',
        ],
        steps: [
          {
            id: 'before-1',
            step: 'STAGE 01 // INTAKE',
            title: 'Scattered Email & Portal Uploads',
            desc: 'Clients email mixed PDFs, phone photos of passports, bank statements, and incomplete Excel questionnaires across multiple threads.',
            metric: '45 mins chasing missing files',
            bad: true,
            durationMinutes: 45,
            owner: 'Client Services / Admin',
            inputs: ['Multi-thread emails', 'JPG phone photos', 'Unlabeled PDFs'],
            outputs: ['Shared folder dump', 'Manual follow-up email list'],
            systemNote:
              'No automated completeness check; missing UBO IDs often go unnoticed until Stage 03.',
          },
          {
            id: 'before-2',
            step: 'STAGE 02 // EXTRACTION',
            title: 'Manual Copy-Paste Into CRM/Tax Software',
            desc: 'Junior associates manually transcribe entity numbers, director names, UBO percentages, and prior-year figures into practice software.',
            metric: '110 mins manual data entry',
            bad: true,
            durationMinutes: 110,
            owner: 'Junior Tax Associate',
            inputs: ['Incorporation certs', 'Excel trial balances', 'Passport scans'],
            outputs: ['Manual CRM entries', 'Tax software profile fields'],
            systemNote:
              'Highest error surface: UTR/company number typos and unlinked source documents.',
          },
          {
            id: 'before-3',
            step: 'STAGE 03 // COMPLIANCE',
            title: 'Line-by-Line KYC & AML Cross-Checking',
            desc: 'Staff manually compare ID expiration dates, registered addresses, and shareholder registries to spot mismatches.',
            metric: '65 mins compliance checking',
            bad: true,
            durationMinutes: 65,
            owner: 'Compliance Analyst',
            inputs: ['CRM profile', 'Companies House / Registry PDF', 'ID & utility scans'],
            outputs: ['Static PDF checklist', 'Ad-hoc Slack/email escalations'],
            systemNote:
              'Silent discrepancies (e.g., old registered address vs. operating office) stall onboarding late.',
          },
          {
            id: 'before-4',
            step: 'STAGE 04 // SIGN-OFF',
            title: 'Partner Review & Rework Loops',
            desc: 'Partner discovers a missing schedule or mismatched address 4 days later, stalling engagement letter sign-off.',
            metric: '32 mins + 4-day turnaround lag',
            bad: true,
            durationMinutes: 32,
            owner: 'Engagement Partner',
            inputs: ['Incomplete KYC pack', 'Unverified tax figures'],
            outputs: ['Rework request back to associate', 'Delayed engagement letter'],
            systemNote:
              'Billable partner time spent auditing admin work instead of advisory strategy.',
          },
        ],
      },
      after: {
        toggleLabel: 'After: Zovixe Pipeline (6 mins)',
        badgeText: 'Zovixe Embedded Pipeline',
        totalMinutes: 6,
        summaryLead: 'Total Automated Cycle: ~6 minutes per client file',
        summaryHighlights: [
          'Full audit log per field',
          'Private cloud / zero data training',
          '1-click CRM & tax sync',
        ],
        steps: [
          {
            id: 'after-1',
            step: 'STAGE 01 // INGESTION',
            title: 'Automated Multi-Channel Capture',
            desc: 'Incoming emails, portal uploads, and scanned PDFs are automatically classified, split by document type, and indexed.',
            metric: '0 mins (Automated webhook)',
            bad: false,
            durationMinutes: 0,
            owner: 'Ingestion Webhook Worker',
            inputs: ['Outlook / Gmail inbox', 'Client Portal webhook', 'Mixed PDF / XLSX / JPG'],
            outputs: ['Classified document bundle', 'Page-level index manifest'],
            systemNote:
              'Zero human sorting. Multi-page PDFs split deterministically into Passport, Cert, and Financials.',
          },
          {
            id: 'after-2',
            step: 'STAGE 02 // EXTRACTION',
            title: 'Schema-Enforced LLM + OCR Parsing',
            desc: 'Model-agnostic extraction pulls UBOs, EIN/UTR numbers, ID dates, and financial totals into validated JSON with source citations.',
            metric: '45 seconds compute time',
            bad: false,
            durationMinutes: 0.75,
            owner: 'Zovixe Extraction Engine',
            inputs: ['Classified docs', 'Strict Pydantic / JSON Schema'],
            outputs: ['Typed entity payload', 'Bounding-box source citations'],
            systemNote:
              'Runs in private VPC/tenant boundary with zero data retention or model training.',
          },
          {
            id: 'after-3',
            step: 'STAGE 03 // VALIDATION',
            title: 'Deterministic Discrepancy & AML Rules',
            desc: 'Cross-checks company registry records against submitted IDs, flags expired documents, and auto-drafts missing-info emails.',
            metric: '15 seconds rule execution',
            bad: false,
            durationMinutes: 0.25,
            owner: 'Deterministic Rules Engine',
            inputs: ['Extracted JSON', 'Companies House / Sanctions API', 'AML policy thresholds'],
            outputs: ['Risk flags (PASS / WARN / BLOCK)', 'Pre-drafted client follow-up'],
            systemNote:
              'Deterministic logic—never leaves compliance thresholds or arithmetic checks to LLM guesswork.',
          },
          {
            id: 'after-4',
            step: 'STAGE 04 // HUMAN-IN-THE-LOOP',
            title: '1-Click Exception Approval & CRM Sync',
            desc: 'Associate reviews only highlighted exceptions in a single screen, approves, and pushes clean records to Xero/CCH/HubSpot.',
            metric: '5 mins partner/associate review',
            bad: false,
            durationMinutes: 5,
            owner: 'Associate / Partner',
            inputs: ['Highlighted exception queue', 'Verified JSON + citations'],
            outputs: ['Synced Xero / CCH / HubSpot record', 'Immutable compliance audit log'],
            systemNote:
              'Staff only touch flagged variances and missing docs; clean fields sync automatically.',
          },
        ],
      },
    },
  },
  roi: {
    badgeLabel: '02 // Capacity & Payback Model',
    titlePrefix: '2. Practice Capacity &',
    titleAccent: 'ROI',
    titleSuffix: 'Calculator',
    subtitle:
      "Adjust the sliders or choose a firm profile to match your firm's monthly onboarding volume and blended billing rate.",
    volumeSlider: {
      label: 'New Client Onboardings / Month',
      unitSingular: 'client',
      unitPlural: 'clients',
      min: 5,
      max: 120,
      step: 1,
      defaultValue: 25,
      ticks: ['5 / mo', '60 / mo', '120 / mo'],
    },
    hoursSlider: {
      label: 'Current Manual Hours per Client File',
      unitSingular: 'hr',
      unitPlural: 'hrs',
      min: 1,
      max: 10,
      step: 0.2,
      defaultValue: 4.2,
      ticks: ['1.0 hr', '5.0 hrs', '10.0 hrs'],
    },
    rateSlider: {
      labelPrefix: 'Blended Associate / Partner Hourly Rate',
      min: 60,
      max: 350,
      step: 5,
      defaultValue: 145,
    },
    automatedHours: 0.1,
    automatedLabel: '6 mins (0.1 hrs)',
    minPaybackDays: 0.5,
    presets: [
      {
        id: 'boutique',
        label: '15-Person Practice',
        sublabelTemplate: '12 files/mo · {currency}125/hr',
        volume: 12,
        hours: 3.8,
        rate: 125,
      },
      {
        id: 'midsize',
        label: '25–35 Person Firm',
        sublabelTemplate: '25 files/mo · {currency}145/hr',
        volume: 25,
        hours: 4.2,
        rate: 145,
      },
      {
        id: 'advisory',
        label: '50-Person Advisory',
        sublabelTemplate: '55 files/mo · {currency}195/hr',
        volume: 55,
        hours: 4.8,
        rate: 195,
      },
    ],
    hoursRecoveredSub: 'Assumes 97% reduction in manual extraction & cross-checking',
    capacityLabel: 'Annual Capacity Unlocked',
    monthlyCapacitySubSuffix: '/month in senior/associate capacity',
    auditServicePrefix: 'Client Onboarding Pipeline Audit',
  },
  sandbox: {
    badgeLabel: '03 // Live Verification Sandbox',
    titlePrefix: '3. Live Pipeline Sandbox:',
    titleAccent: 'KYC',
    titleSuffix: '& Tax Intake Verification',
    subtitle:
      'Select a sample unstructured client packet and run the extraction & discrepancy engine to inspect structured JSON, compliance flags, and auto-drafted follow-ups.',
    runButtonLabel: 'Run Extraction Pipeline →',
    runningButtonLabel: 'Running Pipeline...',
    rawPaneTitle: 'Raw Unstructured Client Submission',
    outputPaneTitle: 'Structured JSON + Compliance Flags',
    idleDescription:
      'Click "Run Extraction Pipeline" to inspect structured fields, cross-document validation checks, and audit logs.',
    pipelineSteps: [
      'Ingesting documents & running OCR...',
      'Enforcing strict JSON extraction schema...',
      'Executing deterministic AML & discrepancy rules...',
    ],
    packets: [
      {
        id: 'corporate-tax',
        buttonLabel: 'Sample A: Multi-Entity Corporate Tax Client',
        shortLabel: 'Sample A · Corporate Tax',
        sourceMeta: 'PDF / Email / ID Scans',
        executionTimeLabel: 'Completed in 1.4s',
        raw: `EMAIL SUBJECT: FW: Onboarding Docs - Meridian Logistics Ltd
FROM: d.vance@meridianlogistics.co.uk
ATTACHMENTS: Cert_of_Incorp.pdf, Director_Passport_DV.jpg, FY25_TrialBalance.xlsx

"Hi team, attached our incorporation cert (Co. No 11849201, Reg: 14 Docklands Way, London E14 9AA). Note we moved offices last month to Unit 4, Canary Wharf E14 5AB. My passport is attached (Expires: 14/02/2026). Sarah Jenkins owns 40% but her ID is still with her PA."`,
        structuredFields: {
          entity_name: 'Meridian Logistics Ltd',
          company_number: '11849201',
          registered_address_cert: '14 Docklands Way, London E14 9AA',
          stated_operating_address: 'Unit 4, Canary Wharf E14 5AB',
          ubos_identified: [
            { name: 'David Vance', ownership: '60%', id_status: 'VERIFIED' },
            { name: 'Sarah Jenkins', ownership: '40%', id_status: 'MISSING' },
          ],
        },
        checksHeading: 'compliance_checks',
        checks: [
          {
            id: 'chk-1',
            severity: 'warn',
            tag: 'WARN',
            message:
              'Address mismatch: Certificate vs. email body (Companies House update required)',
            fieldRef: 'registered_address_cert ↔ stated_operating_address',
          },
          {
            id: 'chk-2',
            severity: 'warn',
            tag: 'WARN',
            message: 'Passport expires 14/02/2026 (< 90 days threshold)',
            fieldRef: 'Director_Passport_DV.jpg',
          },
          {
            id: 'chk-3',
            severity: 'block',
            tag: 'BLOCK',
            message: 'Missing KYC photo ID & proof of address for UBO Sarah Jenkins (40%)',
            fieldRef: 'ubos_identified[1]',
          },
          {
            id: 'chk-4',
            severity: 'pass',
            tag: 'PASS',
            message: 'FY25 Trial Balance balanced (Assets = Liabilities + Equity)',
            fieldRef: 'FY25_TrialBalance.xlsx',
          },
        ],
        nextActionLabel: 'next_action',
        nextAction:
          'Auto-drafted client follow-up requesting Sarah Jenkins KYC + updated utility bill',
        draftTabLabel: 'Auto-Draft Email',
        draftSubject: 'Action Required: Final KYC items for Meridian Logistics Ltd onboarding',
        draftBody: `Hi David,

Thank you for sending over the incorporation certificate, passport scan, and FY25 trial balance for Meridian Logistics Ltd.

Our compliance pre-check flagged three quick items before we can issue your engagement letter:
1. Missing UBO Verification: Photo ID + proof of residential address (dated within 90 days) for Sarah Jenkins (40% beneficial owner).
2. Address Clarification: Your incorporation certificate lists 14 Docklands Way (E14 9AA), while your email notes Unit 4, Canary Wharf (E14 5AB). Please confirm if Companies House AD01 has been filed.
3. Passport Renewal Note: Your current passport expires on 14/02/2026 (< 90-day onboarding window); please share a renewed copy if available.

Upload directly via your secure portal link and we will finalize onboarding within the hour.`,
        auditTrail: [
          {
            timestamp: '00:00.12',
            stage: 'INGESTION',
            detail: 'Parsed email thread + split 3 attachments (Cert_of_Incorp.pdf, JPG, XLSX)',
          },
          {
            timestamp: '00:00.68',
            stage: 'OCR + SCHEMA',
            detail: 'Extracted Co. No 11849201, 2 UBOs (60%/40%), trial balance footings',
          },
          {
            timestamp: '00:01.14',
            stage: 'AML RULES',
            detail: 'Flagged 1 BLOCK (missing 40% UBO ID) and 2 WARN items',
          },
          {
            timestamp: '00:01.40',
            stage: 'HIL QUEUE',
            detail:
              'Generated follow-up email draft & staged HubSpot/Xero sync pending Sarah Jenkins ID',
          },
        ],
      },
      {
        id: 'hnw-advisory',
        buttonLabel: 'Sample B: Cross-Border HNW Advisory Intake',
        shortLabel: 'Sample B · HNW Advisory',
        sourceMeta: 'Portal Submission #4092 (3 PDFs)',
        executionTimeLabel: 'Completed in 1.2s',
        raw: `PORTAL SUBMISSION #4092: Private Wealth & Tax Onboarding
CLIENT: Dr. Elena Rostova (UK Resident, Non-Dom Remittance Review)
FILES: HMRC_SA302_2025.pdf, Zurich_Custody_Statement.pdf, Passport_Scan.pdf

Extracted OCR Notes:
- UTR: 48291 04921 | NINO: QQ 48 29 10 C
- Passport Valid Until: 19/08/2031 (Match: Verified)
- Foreign Custody Dividends Declared in Email: CHF 84,200
- Zurich Statement Line 14 Total Dividends: CHF 91,450`,
        structuredFields: {
          client_name: 'Dr. Elena Rostova',
          tax_identifiers: { utr: '4829104921', nino: 'QQ482910C' },
          kyc_identity: 'Passport valid through 2031-08-19; biometric & MRZ checksum verified',
        },
        checksHeading: 'compliance_checks',
        checks: [
          {
            id: 'chk-b1',
            severity: 'warn',
            tag: 'FLAG',
            message:
              'Dividend discrepancy: Client stated CHF 84,200 vs. Custody Statement CHF 91,450 (+CHF 7,250 delta)',
            fieldRef: 'Zurich_Custody_Statement.pdf#Line14',
          },
          {
            id: 'chk-b2',
            severity: 'pass',
            tag: 'PASS',
            message: 'SA302 tax year 2024/25 matches HMRC gateway figures',
            fieldRef: 'HMRC_SA302_2025.pdf',
          },
          {
            id: 'chk-b3',
            severity: 'pass',
            tag: 'PASS',
            message: 'PEP & Sanctions screening clear (0 hits)',
            fieldRef: 'Sanctions_API_v4',
          },
        ],
        nextActionLabel: 'next_action',
        nextAction:
          'Routed to Tax Partner review queue with CHF 7,250 dividend variance highlighted',
        draftTabLabel: 'Auto-Draft Email',
        draftSubject:
          'Private Wealth Intake #4092 — Clarification on Zurich Custody Dividend Figure',
        draftBody: `Dear Dr. Rostova,

We have verified your passport, HMRC SA302 (2024/25), and regulatory screening checks.

Before our Tax Partner finalizes your Non-Dom remittance schedule, could you confirm one variance flagged during reconciliation?
• Declared Foreign Dividends: CHF 84,200
• Zurich Custody Statement (Line 14): CHF 91,450 (+CHF 7,250 difference — possibly Q4 withholding or reinvested distributions)

Reply with a brief note or supplemental Q4 voucher so our partner can sign off cleanly.`,
        auditTrail: [
          {
            timestamp: '00:00.09',
            stage: 'INGESTION',
            detail: 'Indexed Portal #4092 bundle (SA302, Zurich Custody Statement, Passport)',
          },
          {
            timestamp: '00:00.55',
            stage: 'OCR + MRZ',
            detail: 'Verified passport MRZ checksum (exp 2031-08-19), parsed UTR & NINO',
          },
          {
            timestamp: '00:00.98',
            stage: 'RECONCILIATION',
            detail: 'Cross-checked declared CHF 84,200 vs Line 14 CHF 91,450 (+CHF 7,250 variance)',
          },
          {
            timestamp: '00:01.20',
            stage: 'PARTNER ROUTE',
            detail: 'Cleared PEP/Sanctions & routed variance memo directly to Tax Partner queue',
          },
        ],
      },
    ],
  },
  cta: {
    heading: "Want to Map This Onto Your Firm's Stack?",
    descriptionLead: 'Start with a',
    descriptionBold: 'Fixed-Scope $999 AI Operations Audit & Architecture Blueprint',
    descriptionTail:
      '. We inspect your exact intake workflow, verify security/compliance boundaries, and deliver a fixed-price build roadmap with guaranteed hours-saved projections.',
    guaranteeNote:
      '100% Guarantee: Your $999 audit fee is credited in full toward your implementation sprint.',
    defaultModalService: 'Client Onboarding & KYC Automation Audit',
    modalSubmitService: 'Fixed-Scope $999 AI Operations Audit & Architecture Blueprint',
  },
};
