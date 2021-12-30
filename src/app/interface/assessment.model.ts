import { Timestamp } from "firebase/firestore";

export class Musculoskeletal {
  fallScale: number;
  mobilityTransfers: string;
  assistiveDevices: string[];

  constructor(fs?: number, mt?: string, devices?: [string]) {
    this.fallScale = fs ? fs : 0;
    this.mobilityTransfers = mt ? mt : "";
    this.assistiveDevices = devices ? devices : [];
  }
}

export class Genitourinary {
  urineColor: string;
  urineCharacteristics: string[];
  urinaryPattern: string;

  constructor(uColor?: string, uCharacteristics?: [string], uPattern?: string) {
    this.urineColor = uColor ? uColor : "";
    this.urineCharacteristics = uCharacteristics ? uCharacteristics : [];
    this.urinaryPattern = uPattern ? uPattern : "";
  }
}

export class Assessment {
  dateCreated: Timestamp;
  musculoskeletal: Musculoskeletal;
  genitourinary: Genitourinary;

  constructor(musculoskeletal?: Musculoskeletal, genitourinary?: Genitourinary) {
    this.dateCreated = Timestamp.fromDate(new Date());
    this.musculoskeletal = musculoskeletal ? musculoskeletal : new Musculoskeletal();
    this.genitourinary = genitourinary ? genitourinary : new Genitourinary();
  }
}