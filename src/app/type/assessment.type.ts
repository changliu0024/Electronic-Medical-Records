import { Timestamp } from "firebase/firestore";

const noString = "N/A"; // the default string to use if no value is provided for string variables

export class Cardiovascular {
  // Heart tones
  pulsePattern: boolean;
  heartTones: string;
  rhythm: string;

  // Edema
  jvd: boolean;
  gnpe: boolean;
  rightHand: string;
  rightFoot: string;
  leftFoot: string;
  leftHand: string;

  // Other
  generalizedPerfusion: string;
  capRefill: boolean;
  rue: string;
  rle: string;
  lue: string;
  lle: string;

  constructor(pulsePattern?: boolean, heartTones?: string, rhythm?: string, jvd?: boolean, gnpe?: boolean,
    rightHand?: string, rightFoot?: string, leftFoot?: string, leftHand?: string, generalizedPerfusion?: string,
    capRefill?: boolean, rue?: string, rle?: string, lue?: string, lle?: string) {
      this.pulsePattern = (pulsePattern != null) ? pulsePattern : false;
      this.heartTones = heartTones ? heartTones : noString;
      this.rhythm = rhythm ? rhythm : noString;
      this.jvd = (jvd != null) ? jvd : false;
      this.gnpe = (gnpe != null) ? gnpe : false;
      this.rightHand = rightHand ? rightHand : noString;
      this.rightFoot = rightFoot ? rightFoot : noString;
      this.leftFoot = leftFoot ? leftFoot : noString;
      this.leftHand = leftHand ? leftHand : noString;
      this.generalizedPerfusion = generalizedPerfusion ? generalizedPerfusion : noString;
      this.capRefill = (capRefill != null) ? capRefill : false;
      this.rue = rue ? rue : noString;
      this.rle = rle ? rle : noString;
      this.lue = lue ? lue : noString;
      this.lle = lle ? lle : noString;   
  }
}

export class Respiratory {
  irregularRhythm: boolean;
  quality: string;
  rul: string;
  rll: string;
  rml: string;
  lul: string;
  lll: string;
  cough: boolean;
  coughDescription: string;
  productiveDescription: string[];

  constructor(rhythm?: boolean, quality?: string, rul?: string, rll?: string, rml?: string, lul?: string, lll?: string,
    cough?: boolean, coughDescription?: string, productiveDescription?: string[]) {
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

export class Neurological {
  loc: string;
  orientation: string[];
  extremityMovement: string;
  handGrips: string;
  lePushPull: string;
  pupillaryResponse: string;
  leftPupillaryDilation: string;
  rightPupillaryDilation: string;
  gcss: string;

  // Sensation
  rue: string;
  rle: string;
  lle: string;
  lue: string;

  tremors: string[];

  constructor(loc?: string, orientation?: string[], extremityMovement?: string, handGrips?: string, lePushPull?: string,
    pupillaryResponse?: string, leftPupillaryDilation?: string, rightPupillaryDilation?: string, gcss?: string,
    rue?: string, rle?: string, lle?: string ,lue?: string, tremors?: string[]) {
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

export class Musculoskeletal {
  // Fall risk
  age: string;
  fallHistory: boolean;
  ebu: string; // AKA elimination, bowel and urine
  medications: string;
  pce: string; // AKA patient care equipment
  mobilityFallRisk: string[];
  cognition: string[];
  fallScore: number;

  mobilityAndTransfers: string;  // standby, one, two, max
  assistiveDevices: string[]; // gait belt, walker, cane, trapeze

  constructor(age?: string, fallHistory?: boolean, ebu?: string, medications?: string, pce?: string, 
    mobilityFallRisk?: string[], cognition?: string[], fallScore?: number, mobilityAndTransfers?: string, devices?: string[]) {
    this.age = age ? age : noString;
    this.fallHistory = (fallHistory != null) ? fallHistory : false;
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

export class Gastrointestinal {
  // Bowel sounds (hypoactive, hyperactive, absent)
  ruq: string;
  rlq: string;
  luq: string;
  llq: string;

  dateLastBM: Timestamp | null;
  nausea: boolean;
  emesis: string;   // small, medium, large
  incontinence: boolean;
  hemorrhoids: boolean;

  // Ostomy
  stomaSite: string; // pink, beefy red, pale, purple
  output: string;
  
  constructor(ruq?: string, rlq?: string, luq?: string, llq?: string, date?: Timestamp, nausea?: boolean,
              emesis?: string, incontinence?: boolean, hemorrhoids?: boolean, stomaSite?: string, output?: string) {
    this.ruq = ruq ? ruq : noString;
    this.rlq = rlq ? rlq : noString;
    this.luq = luq ? luq : noString;
    this.llq = llq ? llq : noString;
    this.dateLastBM = date ? date : null;
    this.nausea = (nausea != null) ? nausea : false;
    this.emesis = emesis ? emesis : noString;
    this.incontinence = (incontinence != null) ? incontinence : false;
    this.hemorrhoids = (hemorrhoids != null) ? hemorrhoids : false;
    this.stomaSite = stomaSite ? stomaSite : noString;
    this.output = output ? output : noString;
  }
}

export class Genitourinary {
  urineColor: string;   // yellow, dark yellow, blood tinged
  urineCharacteristics: string[]; // clear, cloudy, sediment, odor
  urinaryPattern: string[]; // frequency, nocturia, dysuria
  
  // Foley
  justification: string;
  securement: string;

  constructor(uColor?: string, uCharacteristics?: string[], uPattern?: string[], justification?: string, securement?: string) {
    this.urineColor = uColor ? uColor : noString;
    this.urineCharacteristics = uCharacteristics ? uCharacteristics : [];
    this.urinaryPattern = uPattern ? uPattern : [];
    this.justification = justification ? justification : noString;
    this.securement = securement ? securement : noString;
  }
}

export class Psychosocial {
  mood: string[];
  suicidal: boolean;

  constructor(mood?: string[], suicidal?: boolean) {
    this.mood = mood ? mood : [];
    this.suicidal = suicidal != null ? suicidal : false;
  }
}

export class Integumentary {
  skinAppearance: string[];

  // Wounds
  location: string;
  staging: string;
  care: string[];

  constructor(skinAppearance?: string[], location?: string, staging?: string, care?: string[]) {
    this.skinAppearance = skinAppearance ? skinAppearance : [];
    this.location = location ? location : noString;
    this.staging = staging ? staging : noString;
    this.care = care ? care : [];
  }
}

export class Assessment {
  date: Timestamp;
  cardiovascular: Cardiovascular;
  respiratory: Respiratory;
  neurological: Neurological;
  musculoskeletal: Musculoskeletal;
  gastrointestinal: Gastrointestinal;
  genitourinary: Genitourinary;
  psychosocial: Psychosocial;
  integumentary: Integumentary;

  constructor(cardiovascular?: Cardiovascular, respiratory?: Respiratory, neurological?: Neurological,
    musculoskeletal?: Musculoskeletal, gastrointestinal?: Gastrointestinal, genitourinary?: Genitourinary,
    psychosocial?: Psychosocial, integumentary?: Integumentary) {
    this.date = Timestamp.now();
    this.cardiovascular = cardiovascular ? cardiovascular : new Cardiovascular();
    this.respiratory = respiratory ? respiratory : new Respiratory();
    this.neurological = neurological ? neurological : new Neurological();
    this.musculoskeletal = musculoskeletal ? musculoskeletal : new Musculoskeletal();
    this.gastrointestinal = gastrointestinal ? gastrointestinal : new Gastrointestinal();
    this.genitourinary = genitourinary ? genitourinary : new Genitourinary();
    this.psychosocial = psychosocial ? psychosocial : new Psychosocial();
    this.integumentary = integumentary ? integumentary : new Integumentary();
  }

  toFirebase() {
    let obj = JSON.parse(JSON.stringify(Object.assign({}, this)))
    obj.date = Timestamp.fromMillis(obj.date.seconds * 1000);

    // TODO: change date in gastrointestinal to Timestamp

    return obj;
  }
}