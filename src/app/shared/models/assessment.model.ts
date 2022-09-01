import { Timestamp } from 'firebase/firestore';
import { HOUR24_DATE_CONFIG } from 'src/app/global';

const noString = 'N/A'; // the default string to use if no value is provided for string variables

/**
 * Holds information about the patient's cardiovascular assessment.
 */
export class Cardiovascular {
  // Heart tones

  /**
   * Whether the patient's pulse pattern is irregular (true) or not (false).
   */
  pulsePattern: boolean;

  /**
   * The patient's heart tones.
   *
   * Options: murmur or gallup.
   */
  heartTones: string;

  /**
   * The patient's heart rhythm. If the nurse selects "other", they should be able to enter
   * a free form text input into the rhythm field.
   *
   * Options: atrial fibrillation, PVC's, PAC's, SVT, atrial flutter, or other - describe.
   */
  rhythm: string;

  // Edema

  /**
   * Whether there is the presence of JVD (true) or not (false).
   */
  jvd: boolean;

  /**
   * Whether there is the presence of generalized non-pitting edema (true) or not (false).
   */
  gnpe: boolean;

  /**
   * The level of pitting edema in the patient's right hand.
   *
   * Options: 1+, 2+, 3+, or 4+.
   */
  rightHand: string;

  /**
   * The level of pitting edema in the patient's right foot.
   *
   * Options: 1+, 2+, 3+, or 4+.
   */
  rightFoot: string;

  /**
   * The level of pitting edema in the patient's left foot.
   *
   * Options: 1+, 2+, 3+, or 4+.
   */
  leftFoot: string;

  /**
   * The level of pitting edema in the patient's left hand.
   *
   * Options: 1+, 2+, 3+, or 4+.
   */
  leftHand: string;

  // Other

  /**
   * The patient's generalized perfusion.
   *
   * Options: cold, pale, cyanotic, or palpitations.
   */
  generalizedPerfusion: string;

  /**
   * Whether the patient's cap refill is greater than 3 seconds (true) or not (false).
   */
  capRefill: boolean;

  // Pulses

  /**
   * The strength of the pulse in the right upper extremity.
   *
   * Options: +3 strong; +2 normal; +1 weak, thready; or +0 absent.
   */
  rue: string;

  /**
   * The strength of the pulse in the right lower extremity.
   *
   * Options: +3 strong; +2 normal; +1 weak, thready; or +0 absent.
   */
  rle: string;

  /**
   * The strength of the pulse in the left upper extremity.
   *
   * Options: +3 strong; +2 normal; +1 weak, thready; or +0 absent.
   */
  lue: string;

  /**
   * The strength of the pulse in the left lower extremity.
   *
   * Options: +3 strong; +2 normal; +1 weak, thready; or +0 absent.
   */
  lle: string;

  constructor(
    pulsePattern?: boolean,
    heartTones?: string,
    rhythm?: string,
    jvd?: boolean,
    gnpe?: boolean,
    rightHand?: string,
    rightFoot?: string,
    leftFoot?: string,
    leftHand?: string,
    generalizedPerfusion?: string,
    capRefill?: boolean,
    rue?: string,
    rle?: string,
    lue?: string,
    lle?: string
  ) {
    this.pulsePattern = pulsePattern != null ? pulsePattern : false;
    this.heartTones = heartTones ? heartTones : noString;
    this.rhythm = rhythm ? rhythm : noString;
    this.jvd = jvd != null ? jvd : false;
    this.gnpe = gnpe != null ? gnpe : false;
    this.rightHand = rightHand ? rightHand : noString;
    this.rightFoot = rightFoot ? rightFoot : noString;
    this.leftFoot = leftFoot ? leftFoot : noString;
    this.leftHand = leftHand ? leftHand : noString;
    this.generalizedPerfusion = generalizedPerfusion ? generalizedPerfusion : noString;
    this.capRefill = capRefill != null ? capRefill : false;
    this.rue = rue ? rue : noString;
    this.rle = rle ? rle : noString;
    this.lue = lue ? lue : noString;
    this.lle = lle ? lle : noString;
  }
}

/**
 * Holds information about the patient's respiratory assessment.
 */
export class Respiratory {
  /**
   * Whether the patient's respiratory rhythm is irregular (true) or not (false).
   */
  irregularRhythm: boolean;

  /**
   * The quality of the patient's respirations.
   *
   * Options: dyspnea, tachypnea, bradypnea, or apnea.
   */
  quality: string;

  // Lung Sounds

  /**
   * The sound of the right upper lobe.
   *
   * Options: coarse rhonchi, crackles/rales, wheezes expiratory, wheezes inspiratory,
   * or other - describe.
   */
  rul: string;

  /**
   * The sound of the right lower lobe.
   *
   * Options: coarse rhonchi, crackles/rales, wheezes expiratory, wheezes inspiratory,
   * or other - describe.
   */
  rll: string;

  /**
   * The sound of the right middle lobe.
   *
   * Options: coarse rhonchi, crackles/rales, wheezes expiratory, wheezes inspiratory,
   * or other - describe.
   */
  rml: string;

  /**
   * The sound of the left upper lobe.
   *
   * Options: coarse rhonchi, crackles/rales, wheezes expiratory, wheezes inspiratory,
   * or other - describe.
   */
  lul: string;

  /**
   * The sound of the left lower lobe.
   *
   * Options: coarse rhonchi, crackles/rales, wheezes expiratory, wheezes inspiratory,
   * or other - describe.
   */
  lll: string;

  /**
   * Whether a cough is present (true) or not (false).
   */
  cough: boolean;

  /**
   * The type of cough, if any. This should only have a value if the "cough" field is true.
   *
   * Options: productive, nonproductive, or dry.
   */
  coughDescription: string;

  /**
   * The characteristics of the product produced by the patient's cough.
   *
   * Options: scant, moderate, large, purulent, blood tinged, black, green, yellow,
   * thick, thin, and tenacious.
   */
  productiveDescription: string[];

  constructor(
    rhythm?: boolean,
    quality?: string,
    rul?: string,
    rll?: string,
    rml?: string,
    lul?: string,
    lll?: string,
    cough?: boolean,
    coughDescription?: string,
    productiveDescription?: string[]
  ) {
    this.irregularRhythm = rhythm ? rhythm : false;
    this.quality = quality ? quality : noString;
    this.rul = rul ? rul : noString;
    this.rll = rll ? rll : noString;
    this.rml = rml ? rml : noString;
    this.lul = lul ? lul : noString;
    this.lll = lll ? lll : noString;
    this.cough = cough ? cough : false;
    this.coughDescription = coughDescription ? coughDescription : noString;
    this.productiveDescription = productiveDescription ? productiveDescription : [];
  }
}

/**
 * Holds information about the patient's neurological assessment.
 */
export class Neurological {
  /**
   * The patient's level of consciousness.
   *
   * Options: lethargic or somnolent.
   */
  loc: string;

  /**
   * The patient's sense of orientation.
   *
   * Options: not to person, not to place, not to time, and not to situation.
   */
  orientation: string[];

  /**
   * The patient's extremity movement.
   */
  extremityMovement: string;

  /**
   * The strength of the patient's hand grips.
   *
   * Options: strong, moderate, or weak.
   */
  handGrips: string;

  /**
   * The strength of the patient's lower extremity push/pull.
   *
   * Options: strong, moderate, or weak.
   */
  lePushPull: string;

  /**
   * Speed of the patient's pupillary response.
   *
   * Options: sluggish or absent.
   */
  pupillaryResponse: string;

  /**
   * The amount of pupillary dilation the patient experiences in their left eye.
   *
   * Options: 2mm, 4mm, 6mm, or 8mm.
   */
  leftPupillaryDilation: string;

  /**
   * The amount of pupillary dilation the patient experiences in their left eye.
   *
   * Options: 2mm, 4mm, 6mm, or 8mm.
   */
  rightPupillaryDilation: string;

  /**
   * The patient's Glasgow Coma Scale score.
   */
  gcss: string;

  // Sensation

  /**
   * Sensation in right upper extremity.
   *
   * Options: numbness or tingling.
   */
  rue: string;

  /**
   * Sensation in right lower extremity.
   *
   * Options: numbness or tingling.
   */
  rle: string;

  /**
   * Sensation in left lower extremity.
   *
   * Options: numbness or tingling.
   */
  lle: string;

  /**
   * Sensation in left upper extremity.
   *
   * Options: numbness or tingling.
   */
  lue: string;

  /**
   * Extremities where the patient experiences tremors.
   *
   * Options: RUE, RLE, LUE, and LLE.
   */
  tremors: string[];

  constructor(
    loc?: string,
    orientation?: string[],
    extremityMovement?: string,
    handGrips?: string,
    lePushPull?: string,
    pupillaryResponse?: string,
    leftPupillaryDilation?: string,
    rightPupillaryDilation?: string,
    gcss?: string,
    rue?: string,
    rle?: string,
    lle?: string,
    lue?: string,
    tremors?: string[]
  ) {
    this.loc = loc ? loc : noString;
    this.orientation = orientation ? orientation : [];
    this.extremityMovement = extremityMovement ? extremityMovement : noString;
    this.handGrips = handGrips ? handGrips : noString;
    this.lePushPull = lePushPull ? lePushPull : noString;
    this.pupillaryResponse = pupillaryResponse ? pupillaryResponse : noString;
    this.leftPupillaryDilation = leftPupillaryDilation ? leftPupillaryDilation : noString;
    this.rightPupillaryDilation = rightPupillaryDilation ? rightPupillaryDilation : noString;
    this.gcss = gcss ? gcss : noString;
    this.rue = rue ? rue : noString;
    this.rle = rle ? rle : noString;
    this.lle = lle ? lle : noString;
    this.lue = lue ? lue : noString;
    this.tremors = tremors ? tremors : [];
  }
}

/**
 * Holds information about the patient's musculoskeletal assessment.
 */
export class Musculoskeletal {
  // Fall Risk Assessment Tool

  /**
   * The patient's age range.
   *
   * Options:
   * "60 - 69 years (1 point)",
   * "70 -79 years (2 points)",
   * or "greater than or equal to 80 years (3 points)".
   */
  age: string;

  /**
   * Whether the patient has had "one fall within 6 months before admission" (true)
   * or not (false).
   */
  fallHistory: boolean;

  /**
   * AKA "elimination, bowel and urine."
   *
   * Options:
   * "Incontinence (2 points)",
   * "Urgency or frequency (2 points)",
   * or "Urgency/frequency and incontinence (4 points)".
   */
  ebu: string;

  /**
   * The number of high fall risk drugs the patient is currently on.
   *
   * Options:
   * "On 1 high fall risk drug (3 points)",
   * "On 2 or more high fall risk drugs (5 points)",
   * or "Sedated procedure within past 24 hours (7 points)".
   */
  medications: string;

  /**
   * AKA "patient care equipment." The number of pieces of equipment that tethers
   * the patient.
   *
   * Options:
   * "One present (1 point)",
   * "Two present (2 points)",
   * or "3 or more present (3 points)".
   */
  pce: string; // AKA patient care equipment

  /**
   * The patient's fall risk score based on their mobility.
   *
   * Options:
   * "Requires assistance or supervision for mobility, transfer, or ambulation (2 points)",
   * "Unsteady gait (2 points)", and
   * "Visual or auditory impairment affecting mobility (2 points)".
   */
  mobilityFallRisk: string[];

  /**
   * The patient's fall risk score based on their cognitive ability.
   *
   * Options:
   * "Altered awareness of immediate physical environment (1 point)",
   * "Impulsive (2 points)", and
   * "Lack of understanding of one's physical and cognitive limitations (4 points)".
   */
  cognition: string[];

  /**
   * The patient's fall score based on the scoring provided by the above options.
   */
  fallScore: number;

  /**
   * The mobility/transfers the patient has.
   *
   * Options: standby assist, one assist, two assists, or max assist.
   */
  mobilityAndTransfers: string;

  /**
   * The assistive devices a patient uses for mobility.
   *
   * Options: gait belt, walker, cane, and trapeze.
   */
  assistiveDevices: string[];

  constructor(
    age?: string,
    fallHistory?: boolean,
    ebu?: string,
    medications?: string,
    pce?: string,
    mobilityFallRisk?: string[],
    cognition?: string[],
    fallScore?: number,
    mobilityAndTransfers?: string,
    devices?: string[]
  ) {
    this.age = age ? age : noString;
    this.fallHistory = fallHistory != null ? fallHistory : false;
    this.ebu = ebu ? ebu : noString;
    this.medications = medications ? medications : noString;
    this.pce = pce ? pce : noString;
    this.mobilityFallRisk = mobilityFallRisk ? mobilityFallRisk : [];
    this.cognition = cognition ? cognition : [];
    this.fallScore = fallScore ? fallScore : 0;
    this.mobilityAndTransfers = mobilityAndTransfers ? mobilityAndTransfers : noString;
    this.assistiveDevices = devices ? devices : [];
  }
}

/**
 * Holds information about the patient's gastrointestinal assessment.
 */
export class Gastrointestinal {
  // Bowel sounds

  /**
   * The bowel sounds occurring in the patient's right upper quadrant.
   *
   * Options: hypoactive, hyperactive, or absent.
   */
  ruq: string;

  /**
   * The bowel sounds occurring in the patient's right lower quadrant.
   *
   * Options: hypoactive, hyperactive, or absent.
   */
  rlq: string;

  /**
   * The bowel sounds occurring in the patient's left upper quadrant.
   *
   * Options: hypoactive, hyperactive, or absent.
   */
  luq: string;

  /**
   * The bowel sounds occurring in the patient's left lower quadrant.
   *
   * Options: hypoactive, hyperactive, or absent.
   */
  llq: string;

  /**
   * The date of the patient's last bowel movement.
   */
  dateLastBM: Timestamp | null;

  /**
   * Whether the patient is nauseous (true) or not (false).
   */
  nausea: boolean;

  /**
   * The amount of the patient's emesis (vomit).
   *
   * Options: small, medium, or large.
   */
  emesis: string;

  /**
   * Whether the patient's bowel control is incontinent (true) or not (false).
   */
  incontinence: boolean;

  /**
   * Whether hemorrhoids is present (true) or absent (false).
   */
  hemorrhoids: boolean;

  // Ostomy

  /**
   * The color of the patient's stoma.
   *
   * Options: pink, beefy red, pale, or purple.
   */
  stomaSite: string;

  /**
   * Describes the patient's output.
   *
   * Options: loose, watery, or formed.
   */
  output: string;

  constructor(
    ruq?: string,
    rlq?: string,
    luq?: string,
    llq?: string,
    date?: Timestamp,
    nausea?: boolean,
    emesis?: string,
    incontinence?: boolean,
    hemorrhoids?: boolean,
    stomaSite?: string,
    output?: string
  ) {
    this.ruq = ruq ? ruq : noString;
    this.rlq = rlq ? rlq : noString;
    this.luq = luq ? luq : noString;
    this.llq = llq ? llq : noString;
    this.dateLastBM = date ? date : null;
    this.nausea = nausea != null ? nausea : false;
    this.emesis = emesis ? emesis : noString;
    this.incontinence = incontinence != null ? incontinence : false;
    this.hemorrhoids = hemorrhoids != null ? hemorrhoids : false;
    this.stomaSite = stomaSite ? stomaSite : noString;
    this.output = output ? output : noString;
  }
}

/**
 * Holds information about the patient's genitourinary assessment.
 */
export class Genitourinary {
  /**
   * The color of the patient's urine.
   *
   * Options: yellow, dark yellow, or blood tinged.
   */
  urineColor: string;

  /**
   * The characteristics of the patient's urine.
   *
   * Options: cloudy, sediment, and odor.
   */
  urineCharacteristics: string[];

  /**
   * The pattern of urination the patient exhibits.
   *
   * Options: frequency, nocturia, dysuria, incontinence, and retention.
   */
  urinaryPattern: string[];

  // Foley

  /**
   * Foley justification.
   */
  justification: string;

  /**
   * Foley securement.
   */
  securement: string;

  constructor(
    uColor?: string,
    uCharacteristics?: string[],
    uPattern?: string[],
    justification?: string,
    securement?: string
  ) {
    this.urineColor = uColor ? uColor : noString;
    this.urineCharacteristics = uCharacteristics ? uCharacteristics : [];
    this.urinaryPattern = uPattern ? uPattern : [];
    this.justification = justification ? justification : noString;
    this.securement = securement ? securement : noString;
  }
}

/**
 * Holds information about the patient's psychosocial assessment.
 */
export class Psychosocial {
  /**
   * The patient's mood.
   *
   * Options: non-interactive, elated, tearful, withdrawn, and flat.
   */
  mood: string[];

  /**
   * Whether the patient has suicidal thoughts or expression.
   */
  suicidal: boolean;

  constructor(mood?: string[], suicidal?: boolean) {
    this.mood = mood ? mood : [];
    this.suicidal = suicidal != null ? suicidal : false;
  }
}

/**
 * Holds information about the patient's integumentary assessment.
 */
export class Integumentary {
  /**
   * The appearance of the patient's skin.
   *
   * Options: diaphoresis, pallor, poor turgor, cool, modeling, and jaundice.
   */
  skinAppearance: string[];

  // Wounds

  /**
   * The location of the wound.
   */
  location: string;

  /**
   * The staging of the wound.
   *
   * Options: stage one, stage two, stage three, stage four, or unstageable.
   */
  staging: string;

  /**
   * The methods to care for the wound.
   *
   * Options: ABD, gauze, wet to dry dressing change, pharmaceutical agent (see MAR),
   * steri strips, staples, well approximated, and dehiscence.
   */
  care: string[];

  constructor(skinAppearance?: string[], location?: string, staging?: string, care?: string[]) {
    this.skinAppearance = skinAppearance ? skinAppearance : [];
    this.location = location ? location : noString;
    this.staging = staging ? staging : noString;
    this.care = care ? care : [];
  }
}

/**
 * Holds information about the patient's nursing assessment.
 *
 * In the sub-assessment categories (cardiovascular, respiratory, etc.), there may be fields with multiple options available.
 * Some of these options are mutually exclusive; some can have multiple options selected. In the sub-assessment classes,
 * multiple-select fields are usually string[] types, and use the word "and" when listing the options in the documentation.
 * Single-select fields are usually non-list types, and use the word "or" when listing the options in the documentation.
 * The other types that use the word "or" are boolean fields: these fields are also "single-select", but only have two options,
 * hence the boolean variable type.
 */
export class Assessment {
  /**
   * The date and time the assessment was created.
   */
  date: Timestamp;

  /**
   * The cardiovascular assessment information.
   */
  cardiovascular: Cardiovascular;

  /**
   * The respiratory assessment information.
   */
  respiratory: Respiratory;

  /**
   * The neurological assessment information.
   */
  neurological: Neurological;

  /**
   * The musculoskeletal assessment information.
   */
  musculoskeletal: Musculoskeletal;

  /**
   * The gastrointestinal assessment information.
   */
  gastrointestinal: Gastrointestinal;

  /**
   * The genitourinary assessment information.
   */
  genitourinary: Genitourinary;

  /**
   * The psychosocial assessment information.
   */
  psychosocial: Psychosocial;

  /**
   * The integumentary assessment information.
   */
  integumentary: Integumentary;

  constructor(
    date?: Timestamp,
    cardiovascular?: Cardiovascular,
    respiratory?: Respiratory,
    neurological?: Neurological,
    musculoskeletal?: Musculoskeletal,
    gastrointestinal?: Gastrointestinal,
    genitourinary?: Genitourinary,
    psychosocial?: Psychosocial,
    integumentary?: Integumentary
  ) {
    this.date = date ? date : Timestamp.now();
    this.cardiovascular = cardiovascular ? cardiovascular : new Cardiovascular();
    this.respiratory = respiratory ? respiratory : new Respiratory();
    this.neurological = neurological ? neurological : new Neurological();
    this.musculoskeletal = musculoskeletal ? musculoskeletal : new Musculoskeletal();
    this.gastrointestinal = gastrointestinal ? gastrointestinal : new Gastrointestinal();
    this.genitourinary = genitourinary ? genitourinary : new Genitourinary();
    this.psychosocial = psychosocial ? psychosocial : new Psychosocial();
    this.integumentary = integumentary ? integumentary : new Integumentary();
  }

  /**
   *
   * @returns The assessment's Timestamp as a date string, formatted as "MM/DD/YYYY @ HH:MM"
   */
  get dateString(): string {
    return this.date.toDate().toLocaleString([], HOUR24_DATE_CONFIG).replace(',', ' @');
  }

  /**
   * Prepares the Assessment's format for Firebase by converting the assessment to JSON,
   * with the JSON object's date being a Timestamp.
   *
   * @returns an Assessment represented as JSON.
   */
  toFirebase() {
    let obj = JSON.parse(JSON.stringify(Object.assign({}, this)));
    obj.date = Timestamp.fromMillis(obj.date.seconds * 1000);

    // TODO: change date in gastrointestinal to Timestamp

    return obj;
  }
}
