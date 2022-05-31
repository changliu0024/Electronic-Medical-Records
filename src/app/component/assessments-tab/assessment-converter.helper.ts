/**
 * Refer to assessments-tab.component.ts for the detailed layout of the
 * Nursing Assessment form.
 */

import { FormControl, FormGroup } from "@angular/forms";
import { Timestamp } from "firebase/firestore";
import { Assessment, Cardiovascular, Gastrointestinal, Genitourinary, Integumentary, Musculoskeletal, Neurological, Psychosocial, Respiratory } from "src/app/types/assessment.type";

export function formToAssessment(fg: FormGroup): Assessment {
  return new Assessment(
    getFormDate(fg.controls.date as FormControl),
    formToCardiovascular(fg.controls.cardiovascular as FormGroup),
    formToRespiratory(fg.controls.respiratory as FormGroup),
    formToNeurological(fg.controls.neurological as FormGroup),
    formToMusculoskeletal(fg.controls.musculoskeletal as FormGroup),
    formToGastrointestinal(fg.controls.gastrointestinal as FormGroup),
    formToGenitourinary(fg.controls.genitourinary as FormGroup),
    formToPsychosocial(fg.controls.psychosocial as FormGroup),
    formToIntegumentary(fg.controls.integumentary as FormGroup)
  )
}

export function getFormDate(fc: FormControl) {
  // Assume fc.value is of the form YYYY-MM-DDTHH:MM; this allows us to convert it
  //  to a date
  let val = fc.value;
  if(val) {
    return Timestamp.fromDate(new Date(val));
  }
  else {
    return Timestamp.now();
  }
}

export function formToCardiovascular(fg: FormGroup) {
  // Heart tones
  let pulsePattern = fg.get("heartTones.pulsePattern")?.value;
  let heartTones = fg.get("heartTones.heartTones")?.value;
  let rhythm = fg.get("heartTones.rhythm")?.value;

  // Append other text to form values that are "Other"
  if(rhythm == "Other") { rhythm = rhythm + " - " + fg.get("heartTones.otherRhythm")?.value; }

  // Edema
  let jvd = fg.get("edema.jvd")?.value;
  let gnpe = fg.get("edema.gnpe")?.value;
  let rightHand = fg.get("edema.pittingEdema.rightHand")?.value;
  let rightFoot = fg.get("edema.pittingEdema.rightFoot")?.value;
  let leftFoot = fg.get("edema.pittingEdema.leftFoot")?.value;
  let leftHand = fg.get("edema.pittingEdema.leftHand")?.value;

  // Other
  let generalizedPerfusion = fg.controls.generalizedPerfusion.value;
  let capRefill = fg.controls.capRefill.value;
  let rue = fg.get("pulses.rue")?.value;
  let rle = fg.get("pulses.rle")?.value;
  let lue = fg.get("pulses.lue")?.value;
  let lle = fg.get("pulses.lle")?.value;

  return new Cardiovascular(pulsePattern, heartTones, rhythm, jvd, gnpe, rightHand, rightFoot, leftFoot, leftHand,
    generalizedPerfusion, capRefill, rue, rle, lue, lle);
}

export function formToRespiratory(fg: FormGroup) {
  // Respiratory Pattern
  let irregularRhythm = fg.get("respiratoryPattern.irregularRhythm")?.value;
  let quality = fg.get("respiratoryPattern.quality")?.value;

  // Lung sounds
  let rul = fg.get("lungSounds.rul")?.value;
  let rll = fg.get("lungSounds.rll")?.value;
  let rml = fg.get("lungSounds.rml")?.value;
  let lul = fg.get("lungSounds.lul")?.value;
  let lll = fg.get("lungSounds.lll")?.value;

  // Append other text to form values that are "Other"
  if(rul == "Other") { rul = rul + " - " + fg.get("lungSounds.otherRul")?.value; }
  if(rll == "Other") { rll = rll + " - " + fg.get("lungSounds.otherRll")?.value; }
  if(rml == "Other") { rml = rml + " - " + fg.get("lungSounds.otherRml")?.value; }
  if(lul == "Other") { lul = lul + " - " + fg.get("lungSounds.otherLul")?.value; }
  if(lll == "Other") { lll = lll + " - " + fg.get("lungSounds.otherLll")?.value; }

  // Cough
  let cough = fg.controls.cough.value;
  let coughDescription = fg.controls.coughDescription.value;
  let productiveDescription = getAllTrueValues(fg.controls.productiveDescription.value);

  return new Respiratory(irregularRhythm, quality, rul, rll, rml, lul, lll, cough, coughDescription, productiveDescription);
}

export function formToNeurological(fg: FormGroup) {
  let loc = fg.controls.loc.value;
  let orientation = getAllTrueValues(fg.controls.orientation.value);
  let extremityMovement = fg.controls.extremityMovement.value;
  let handGrips = fg.controls.handGrips.value;
  let lePushPull = fg.controls.lePushPull.value;
  let pupillaryResponse = fg.controls.pupillaryResponse.value;
  let leftPupillaryDilation = fg.get("pupillaryDilation.left")?.value;
  let rightPupillaryDilation = fg.get("pupillaryDilation.right")?.value;
  let gcss = fg.controls.gcss.value;

  // Sensation
  let rue = fg.get("sensation.rue")?.value;
  let rle = fg.get("sensation.rle")?.value;
  let lle = fg.get("sensation.lle")?.value;
  let lue = fg.get("sensation.lue")?.value;

  let tremors = getAllTrueValues(fg.controls.tremors.value);

  return new Neurological(loc, orientation, extremityMovement, handGrips, lePushPull, pupillaryResponse,
    leftPupillaryDilation, rightPupillaryDilation, gcss, rue, rle, lle, lue, tremors);
}

export function formToMusculoskeletal(fg: FormGroup) {
  // Fall Risk
  let age = fg.get("fallRisk.age")?.value;
  let fallHistory = fg.get("fallRisk.fallHistory")?.value;
  let ebu = fg.get("fallRisk.ebu")?.value;
  let medications = fg.get("fallRisk.medications")?.value;
  let pce = fg.get("fallRisk.pce")?.value;
  let fallRiskMobility = getAllTrueValues(fg.get("fallRisk.mobility")?.value);
  let cognition = getAllTrueValues(fg.get("fallRisk.cognition")?.value);
  let fallScore = fg.controls.fallScore.value;

  // Mobility
  let mobilityAndTransfers = fg.controls.mobilityAndTransfers.value;

  // Assistive Devices
  let assistiveDevices = getAllTrueValues(fg.controls.assistiveDevices.value);

  return new Musculoskeletal(age, fallHistory, ebu, medications, pce, fallRiskMobility,
    cognition, fallScore, mobilityAndTransfers, assistiveDevices);
}

export function formToGastrointestinal(fg: FormGroup) {
  let controls = fg.controls

  // Bowel Sounds
  let ruq = fg.get("bowelSounds.ruq")?.value;
  let rlq = fg.get("bowelSounds.rlq")?.value;
  let luq = fg.get("bowelSounds.luq")?.value;
  let llq = fg.get("bowelSounds.llq")?.value;

  // Other info
  let dateLastBM = controls.dateLastBM.value;
  let nausea = controls.nausea.value;
  let emesis = controls.emesis.value;
  let incontinence = controls.incontinence.value;
  let hemorrhoids = controls.hemorrhoids.value;

  // Ostomy
  let stomaSite = fg.get("ostomy.stomaSite")?.value;
  let output = fg.get("ostomy.output")?.value;

  return new Gastrointestinal(ruq, rlq, luq, llq, dateLastBM, nausea, emesis,
    incontinence, stomaSite, output, hemorrhoids);
}

export function formToGenitourinary(fg: FormGroup) {
  let urineColor = fg.controls.urineColor.value;
  let urineChars = getAllTrueValues(fg.controls.urineCharacteristics.value);
  let urinaryPattern = getAllTrueValues(fg.controls.urinaryPattern.value);
  
  // Foley
  let justification = fg.get("foley.justification")?.value;
  let securement = fg.get("foley.securement")?.value;

  return new Genitourinary(urineColor, urineChars, urinaryPattern, justification, securement);
}

export function formToPsychosocial(fg: FormGroup) {
  let mood = getAllTrueValues(fg.controls.mood.value);
  let suicidal = fg.controls.suicidal.value;

  return new Psychosocial(mood, suicidal);
}

export function formToIntegumentary(fg: FormGroup) {
  let skinAppearance = getAllTrueValues(fg.get("skinAppearance")?.value);
  
  // Wounds
  let location = fg.get("wounds.location")?.value;
  let staging = fg.get("wounds.staging")?.value;
  let care = getAllTrueValues(fg.get("wounds.care")?.value);
  
  return new Integumentary(skinAppearance, location, staging, care);
}

function getAllTrueValues(obj: object): string[] {
  return Object.keys(obj).filter(key => obj[key as keyof object] == true);
}