import { Timestamp } from "firebase/firestore";

const noString = "N/A";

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
  respiratory: Respiratory;
  musculoskeletal: Musculoskeletal;
  gastrointestinal: Gastrointestinal;
  genitourinary: Genitourinary;
  psychosocial: Psychosocial;
  integumentary: Integumentary;

  constructor(respiratory?: Respiratory, musculoskeletal?: Musculoskeletal, gastrointestinal?: Gastrointestinal, genitourinary?: Genitourinary,
    psychosocial?: Psychosocial, integumentary?: Integumentary) {
    this.date = Timestamp.now();
    this.respiratory = respiratory ? respiratory : new Respiratory();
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