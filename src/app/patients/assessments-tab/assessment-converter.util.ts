/**
 * Refer to assessments-tab.component.ts for the detailed layout of the
 * Nursing Assessment form.
 */

import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { Timestamp } from 'firebase/firestore';
import {
  Assessment,
  Cardiovascular,
  Gastrointestinal,
  Genitourinary,
  Integumentary,
  Musculoskeletal,
  Neurological,
  Psychosocial,
  Respiratory,
} from 'src/app/shared/models/assessment.model';

export function formToAssessment(fg: UntypedFormGroup): Assessment {
  return new Assessment(
    getFormDate(fg.controls.date as UntypedFormControl),
    formToCardiovascular(fg.controls.cardiovascular as UntypedFormGroup),
    formToRespiratory(fg.controls.respiratory as UntypedFormGroup),
    formToNeurological(fg.controls.neurological as UntypedFormGroup),
    formToMusculoskeletal(fg.controls.musculoskeletal as UntypedFormGroup),
    formToGastrointestinal(fg.controls.gastrointestinal as UntypedFormGroup),
    formToGenitourinary(fg.controls.genitourinary as UntypedFormGroup),
    formToPsychosocial(fg.controls.psychosocial as UntypedFormGroup),
    formToIntegumentary(fg.controls.integumentary as UntypedFormGroup)
  );
}

export function getFormDate(fc: UntypedFormControl) {
  // Assume fc.value is of the form YYYY-MM-DDTHH:MM; this allows us to convert it
  //  to a date
  const val = fc.value;
  if (val) {
    return Timestamp.fromDate(new Date(val));
  } else {
    return Timestamp.now();
  }
}

export function formToCardiovascular(fg: UntypedFormGroup) {
  // Heart tones
  const pulsePattern = fg.get('heartTones.pulsePattern')?.value;
  const heartTones = fg.get('heartTones.heartTones')?.value;
  let rhythm = fg.get('heartTones.rhythm')?.value;

  // Append other text to form values that are "Other"
  if (rhythm == 'Other') {
    rhythm = rhythm + ' - ' + fg.get('heartTones.otherRhythm')?.value;
  }

  // Edema
  const jvd = fg.get('edema.jvd')?.value;
  const gnpe = fg.get('edema.gnpe')?.value;
  const rightHand = fg.get('edema.pittingEdema.rightHand')?.value;
  const rightFoot = fg.get('edema.pittingEdema.rightFoot')?.value;
  const leftFoot = fg.get('edema.pittingEdema.leftFoot')?.value;
  const leftHand = fg.get('edema.pittingEdema.leftHand')?.value;

  // Other
  const generalizedPerfusion = fg.controls.generalizedPerfusion.value;
  const capRefill = fg.controls.capRefill.value;
  const rue = fg.get('pulses.rue')?.value;
  const rle = fg.get('pulses.rle')?.value;
  const lue = fg.get('pulses.lue')?.value;
  const lle = fg.get('pulses.lle')?.value;

  return new Cardiovascular(
    pulsePattern,
    heartTones,
    rhythm,
    jvd,
    gnpe,
    rightHand,
    rightFoot,
    leftFoot,
    leftHand,
    generalizedPerfusion,
    capRefill,
    rue,
    rle,
    lue,
    lle
  );
}

export function formToRespiratory(fg: UntypedFormGroup) {
  // Respiratory Pattern
  const irregularRhythm = fg.get('respiratoryPattern.irregularRhythm')?.value;
  const quality = fg.get('respiratoryPattern.quality')?.value;

  // Lung sounds
  let rul = fg.get('lungSounds.rul')?.value;
  let rll = fg.get('lungSounds.rll')?.value;
  let rml = fg.get('lungSounds.rml')?.value;
  let lul = fg.get('lungSounds.lul')?.value;
  let lll = fg.get('lungSounds.lll')?.value;

  // Append other text to form values that are "Other"
  if (rul == 'Other') {
    rul = rul + ' - ' + fg.get('lungSounds.otherRul')?.value;
  }
  if (rll == 'Other') {
    rll = rll + ' - ' + fg.get('lungSounds.otherRll')?.value;
  }
  if (rml == 'Other') {
    rml = rml + ' - ' + fg.get('lungSounds.otherRml')?.value;
  }
  if (lul == 'Other') {
    lul = lul + ' - ' + fg.get('lungSounds.otherLul')?.value;
  }
  if (lll == 'Other') {
    lll = lll + ' - ' + fg.get('lungSounds.otherLll')?.value;
  }

  // Cough
  const cough = fg.controls.cough.value;
  const coughDescription = fg.controls.coughDescription.value;
  const productiveDescription = fg.controls.productiveDescription.value;

  return new Respiratory(
    irregularRhythm,
    quality,
    rul,
    rll,
    rml,
    lul,
    lll,
    cough,
    coughDescription,
    productiveDescription
  );
}

export function formToNeurological(fg: UntypedFormGroup) {
  const loc = fg.controls.loc.value;
  const orientation = fg.controls.orientation.value;
  const extremityMovement = fg.controls.extremityMovement.value;
  const handGrips = fg.controls.handGrips.value;
  const lePushPull = fg.controls.lePushPull.value;
  const pupillaryResponse = fg.controls.pupillaryResponse.value;
  const leftPupillaryDilation = fg.get('pupillaryDilation.left')?.value;
  const rightPupillaryDilation = fg.get('pupillaryDilation.right')?.value;
  const gcss = fg.controls.gcss.value;

  // Sensation
  const rue = fg.get('sensation.rue')?.value;
  const rle = fg.get('sensation.rle')?.value;
  const lle = fg.get('sensation.lle')?.value;
  const lue = fg.get('sensation.lue')?.value;

  const tremors = fg.controls.tremors.value;

  return new Neurological(
    loc,
    orientation,
    extremityMovement,
    handGrips,
    lePushPull,
    pupillaryResponse,
    leftPupillaryDilation,
    rightPupillaryDilation,
    gcss,
    rue,
    rle,
    lle,
    lue,
    tremors
  );
}

export function formToMusculoskeletal(fg: UntypedFormGroup) {
  // Fall Risk
  const age = fg.get('fallRisk.age')?.value;
  const fallHistory = fg.get('fallRisk.fallHistory')?.value;
  const ebu = fg.get('fallRisk.ebu')?.value;
  const medications = fg.get('fallRisk.medications')?.value;
  const pce = fg.get('fallRisk.pce')?.value;
  const fallRiskMobility = fg.get('fallRisk.mobility')?.value;
  const cognition = fg.get('fallRisk.cognition')?.value;
  const fallScore = fg.controls.fallScore.value;

  // Mobility
  const mobilityAndTransfers = fg.controls.mobilityAndTransfers.value;

  // Assistive Devices
  const assistiveDevices = fg.controls.assistiveDevices.value;

  return new Musculoskeletal(
    age,
    fallHistory,
    ebu,
    medications,
    pce,
    fallRiskMobility,
    cognition,
    fallScore,
    mobilityAndTransfers,
    assistiveDevices
  );
}

export function formToGastrointestinal(fg: UntypedFormGroup) {
  const controls = fg.controls;

  // Bowel Sounds
  const ruq = fg.get('bowelSounds.ruq')?.value;
  const rlq = fg.get('bowelSounds.rlq')?.value;
  const luq = fg.get('bowelSounds.luq')?.value;
  const llq = fg.get('bowelSounds.llq')?.value;

  // Other info
  const dateLastBM = Timestamp.fromDate(new Date(controls.dateLastBM.value));
  const nausea = controls.nausea.value;
  const emesis = controls.emesis.value;
  const incontinence = controls.incontinence.value;
  const hemorrhoids = controls.hemorrhoids.value;

  // Ostomy
  const stomaSite = fg.get('ostomy.stomaSite')?.value;
  const output = fg.get('ostomy.output')?.value;

  return new Gastrointestinal(
    ruq,
    rlq,
    luq,
    llq,
    dateLastBM,
    nausea,
    emesis,
    incontinence,
    stomaSite,
    output,
    hemorrhoids
  );
}

export function formToGenitourinary(fg: UntypedFormGroup) {
  const urineColor = fg.controls.urineColor.value;
  const urineChars = fg.controls.urineCharacteristics.value;
  const urinaryPattern = fg.controls.urinaryPattern.value;

  // Foley
  const justification = fg.get('foley.justification')?.value;
  const securement = fg.get('foley.securement')?.value;

  return new Genitourinary(urineColor, urineChars, urinaryPattern, justification, securement);
}

export function formToPsychosocial(fg: UntypedFormGroup) {
  const mood = fg.controls.mood.value;
  const suicidal = fg.controls.suicidal.value;

  return new Psychosocial(mood, suicidal);
}

export function formToIntegumentary(fg: UntypedFormGroup) {
  const skinAppearance = fg.get('skinAppearance')?.value;

  // Wounds
  const location = fg.get('wounds.location')?.value;
  const staging = fg.get('wounds.staging')?.value;
  const care = fg.get('wounds.care')?.value;

  return new Integumentary(skinAppearance, location, staging, care);
}
