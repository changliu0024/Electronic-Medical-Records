/**
 * Refer to assessments-tab.component.ts for the detailed layout of the
 * Nursing Assessment form.
 */

import { FormGroup } from "@angular/forms";
import { Assessment, Gastrointestinal, Genitourinary, Integumentary, Musculoskeletal, Psychosocial, Respiratory } from "src/app/type/assessment.type";

export function formToAssessment(fg: FormGroup): Assessment {
  return new Assessment(
    formToRespiratory(fg.controls.respiratory as FormGroup),
    formToMusculoskeletal(fg.controls.musculoskeletal as FormGroup),
    formToGastrointestinal(fg.controls.gastrointestinal as FormGroup),
    formToGenitourinary(fg.controls.genitourinary as FormGroup),
    formToPsychosocial(fg.controls.psychosocial as FormGroup),
    formToIntegumentary(fg.controls.integumentary as FormGroup)
  )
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

  // Cough
  let cough = fg.controls.cough.value;
  let coughDescription = fg.controls.coughDescription.value;
  let productiveDescription = getAllTrueValues(fg.controls.productiveDescription.value);

  return new Respiratory(irregularRhythm, quality, rul, rll, rml, lul, lll, cough, coughDescription, productiveDescription);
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