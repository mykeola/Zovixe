export type WorkflowMode = 'before' | 'after';

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  desc: string;
  metric: string;
  bad: boolean;
  durationMinutes: number;
  inputs: string[];
  outputs: string[];
  owner: string;
  systemNote: string;
}

export interface WorkflowModeData {
  toggleLabel: string;
  badgeText: string;
  totalMinutes: number;
  summaryLead: string;
  summaryHighlights: string[];
  steps: WorkflowStage[];
}

export interface RoiPreset {
  id: string;
  label: string;
  sublabelTemplate: string;
  volume: number;
  hours: number;
  rate: number;
}

export interface RoiSliderRange {
  label: string;
  unitSingular: string;
  unitPlural: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  ticks: [string, string, string];
}

export interface RoiCalculatorConfig {
  badgeLabel: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix: string;
  subtitle: string;
  volumeSlider: RoiSliderRange;
  hoursSlider: RoiSliderRange;
  rateSlider: {
    labelPrefix: string;
    min: number;
    max: number;
    step: number;
    defaultValue: number;
  };
  automatedHours: number;
  automatedLabel: string;
  minPaybackDays: number;
  presets: RoiPreset[];
  hoursRecoveredSub: string;
  capacityLabel: string;
  monthlyCapacitySubSuffix: string;
  auditServicePrefix: string;
}

export type CheckSeverity = 'warn' | 'block' | 'pass';

export interface SandboxCheckItem {
  id: string;
  severity: CheckSeverity;
  tag: string;
  message: string;
  fieldRef: string;
}

export interface SandboxPacket {
  id: string;
  buttonLabel: string;
  shortLabel: string;
  sourceMeta: string;
  executionTimeLabel: string;
  raw: string;
  structuredFields: Record<string, unknown>;
  checksHeading: string;
  checks: SandboxCheckItem[];
  nextActionLabel?: string;
  nextAction?: string;
  draftTabLabel: string;
  draftSubject: string;
  draftBody: string;
  auditTrail: {
    timestamp: string;
    stage: string;
    detail: string;
  }[];
}

export interface SandboxConfig {
  badgeLabel: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix: string;
  subtitle: string;
  runButtonLabel: string;
  runningButtonLabel: string;
  rawPaneTitle: string;
  outputPaneTitle: string;
  idleDescription: string;
  pipelineSteps: [string, string, string];
  packets: SandboxPacket[];
}

export interface WorkflowSectionConfig {
  badgeLabel: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix: string;
  subtitle: string;
  modes: Record<WorkflowMode, WorkflowModeData>;
}

export interface TeardownHeroConfig {
  industryBadge: string;
  headlineStart: string;
  headlineBeforeMetric: string;
  headlineMiddle: string;
  headlineAfterMetric: string;
  subtext: string;
  sandboxButtonLabel: string;
  jumpPills: { href: string; label: string }[];
}

export interface TeardownCtaConfig {
  heading: string;
  descriptionLead: string;
  descriptionBold: string;
  descriptionTail: string;
  guaranteeNote: string;
  defaultModalService: string;
  modalSubmitService: string;
}

export interface TeardownConfig {
  hero: TeardownHeroConfig;
  workflow: WorkflowSectionConfig;
  roi: RoiCalculatorConfig;
  sandbox: SandboxConfig;
  cta: TeardownCtaConfig;
}
