import { FormOption } from 'src/app/shared/models/form-option.model';

export const mobilityAndTransfersOptions = [
  new FormOption('No assists'),
  new FormOption('Standby assist'),
  new FormOption('One assist'),
  new FormOption('Two assists'),
  new FormOption('Max assists'),
];

export const deviceOptions = [
  new FormOption('Gait Belt'),
  new FormOption('Walker'),
  new FormOption('Cane'),
  new FormOption('Trapeze'),
];

export const ageOptions = [
  new FormOption('60 - 69 years (1 point)'),
  new FormOption('70 - 79 years (2 points)'),
  new FormOption('greater than or equal to 80 years (3 points)'),
];

export const fallHistoryOption = 'One fall within 6 months before admission (5 points)';

export const ebuOptions = [
  new FormOption('Incontinence (2 points)'),
  new FormOption('Urgency or frequency (2 points)'),
  new FormOption('Urgency/frequency and incontinence (4 points)'),
];

export const medicationsOptions = [
  new FormOption('On 1 high fall risk drug (3 points)'),
  new FormOption('On 2 or more high fall risk drugs (5 points)'),
  new FormOption('Sedated procedure within past 24 hours (7 points)'),
];

export const pceOptions = [
  new FormOption('One present (1 point)'),
  new FormOption('Two present (2 points)'),
  new FormOption('3 or more present (3 points)'),
];

export const MOBILITY_FALL_RISK_ASSISTANCE =
  'Requires assistance or supervision for mobility, transfer, or ambulation (2 points)';
export const MOBILITY_FALL_RISK_GAIT = 'Unsteady gait (2 points)';
export const MOBILITY_FALL_RISK_IMPAIRMENT =
  'Visual or auditory impairment affecting mobility (2 points)';
export const mobilityFallRiskOptions = [
  new FormOption(MOBILITY_FALL_RISK_ASSISTANCE),
  new FormOption(MOBILITY_FALL_RISK_GAIT),
  new FormOption(MOBILITY_FALL_RISK_IMPAIRMENT),
];

export const COGNITION_FALL_RISK_AWARENESS =
  'Altered awareness of immediate physical environment (1 point)';
export const COGNITION_FALL_RISK_IMPULSIVE = 'Impulsive (2 points)';
export const COGNITION_FALL_RISK_UNDERSTANDING =
  "Lack of understanding of one's physical and cognitive limitations (4 points)";
export const cognitionOptions = [
  new FormOption(COGNITION_FALL_RISK_AWARENESS),
  new FormOption(COGNITION_FALL_RISK_IMPULSIVE),
  new FormOption(COGNITION_FALL_RISK_UNDERSTANDING),
];
