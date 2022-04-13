import { Timestamp } from "firebase/firestore";

export class Respiratory {
  regularRhythm: boolean = true;
  quality: string = "";
  rul: string = "";
  rll: string = "";
  rml: string = "";
  lul: string = "";
  lll: string = "";
  cough: boolean = false;
  coughDescriptor: string = "";
  // productiveDescriptor:
}

export class Musculoskeletal {
  fallScale: number;
  mobilityTransfers: string;  // standby, one, two, max
  assistiveDevices: string[]; // gait belt, walker, cane, trapeze

  constructor(fs?: number, mt?: string, devices?: [string]) {
    this.fallScale = fs ? fs : 0;
    this.mobilityTransfers = mt ? mt : "";
    this.assistiveDevices = devices ? devices : [];
  }
}

export class Gastrointestinal {
  // Bowel sounds (hypoactive, hyperactive, absent)
  ruq: string;
  rlq: string;
  luq: string;
  llq: string;

  dateLastBM: Timestamp;
  nausea: boolean;
  emesis: string;   // small, medium, large
  continence: boolean;
  stomaSiteColor: string; // pink, beefy red, pale, purple

  constructor(ruq?: string, rlq?: string, luq?: string, llq?: string, date?: Timestamp, nausea?: boolean,
              emesis?: string, continence?: boolean, ssc?: string) {
    this.ruq = ruq ? ruq : "";
    this.rlq = rlq ? rlq : "";
    this.luq = luq ? luq : "";
    this.llq = llq ? llq : "";
    this.dateLastBM = date ? date : Timestamp.fromDate(new Date());
    this.nausea = (nausea != null) ? nausea : false;
    this.emesis = emesis ? emesis : "";
    this.continence = (continence != null) ? continence : false;
    this.stomaSiteColor = ssc ? ssc : "";
  }
}

export class Genitourinary {
  urineColor: string;   // yellow, dark yellow, blood tinged
  urineCharacteristics: string[]; // clear, cloudy, sediment, odor
  urinaryPattern: string; // frequency, nocturia, dysuria

  constructor(uColor?: string, uCharacteristics?: [string], uPattern?: string) {
    this.urineColor = uColor ? uColor : "";
    this.urineCharacteristics = uCharacteristics ? uCharacteristics : [];
    this.urinaryPattern = uPattern ? uPattern : "";
  }
}

export class Assessment {
  date: Timestamp;
  respiratory: Respiratory;
  musculoskeletal: Musculoskeletal;
  gastrointestinal: Gastrointestinal;
  genitourinary: Genitourinary;

  constructor(respiratory?: Respiratory, musculoskeletal?: Musculoskeletal, gastrointestinal?: Gastrointestinal, genitourinary?: Genitourinary) {
    this.date = Timestamp.now();
    this.respiratory = respiratory ? respiratory : new Respiratory();
    this.musculoskeletal = musculoskeletal ? musculoskeletal : new Musculoskeletal();
    this.gastrointestinal = gastrointestinal ? gastrointestinal : new Gastrointestinal();
    this.genitourinary = genitourinary ? genitourinary : new Genitourinary();
  }

  toFirebase() {
    let obj = JSON.parse(JSON.stringify(Object.assign({}, this)))
    obj.date = Timestamp.fromMillis(obj.date.seconds * 1000);

    // TODO: change date in gastrointestinal to Timestamp

    return obj;
  }
}