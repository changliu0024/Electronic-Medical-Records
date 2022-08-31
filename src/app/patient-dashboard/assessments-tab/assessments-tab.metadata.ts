export const initialFormState = {
  // Date
  date: '',

  // Cardiovascular
  cardiovascular: {
    heartTones: {
      pulsePattern: false, // is pulse pattern irregular?
      heartTones: '', // murmur, gallup
      rhythm: '', // NSR, atrial fibrillation, PVC's, PAC's, SVT, Atrial flutter, other
      otherRhythm: '', // for nurse to fill out if rhythm is "Other"
    },
    edema: {
      jvd: false, // presence of JVD
      gnpe: false, // generalized non-pitting edema
      pittingEdema: {
        rightHand: '',
        rightFoot: '',
        leftFoot: '',
        leftHand: '',
      },
    },
    generalizedPerfusion: '', // cold, pale, cyanotic, palpitations
    capRefill: false, // is cap refill > 3 seconds?
    pulses: {
      rue: '', // +3 strong, +2 normal, +1 weak, thready, 0 absent
      rle: '',
      lue: '',
      lle: '',
    },
  },

  // Respiratory
  respiratory: {
    respiratoryPattern: {
      irregularRhythm: false,
      quality: '',
    },
    lungSounds: {
      rul: '', // wnl, coarse rhonchi, crackles/rales, wheezes expiratory, wheezes inspiratory, other
      otherRul: '', // for nurse to fill out if lung sound is "Other"
      rll: '',
      otherRll: '',
      rml: '',
      otherRml: '',
      lul: '',
      otherLul: '',
      lll: '',
      otherLll: '',
    },
    cough: false,
    coughDescription: '', // productive, nonproductive, dry
    productiveDescription: [],
  },

  // Neurological
  neurological: {
    loc: '', // lethargic, somnolent
    orientation: [],
    extremityMovement: '',
    handGrips: '', // moderate, weak
    lePushPull: '', // moderate, weak
    pupillaryResponse: '', // sluggish, absent
    pupillaryDilation: {
      left: '', // 2mm, 4mm, 6mm, 8mm
      right: '',
    },
    gcss: '', // AKA Glasgow Coma Scale score
    sensation: {
      rue: '', // numbness, tingling, full sensation
      rle: '',
      lle: '',
      lue: '',
    },
    tremors: [],
  },

  // Musculoskeletal
  musculoskeletal: {
    // Refer to the "Johns Hopkins Fall Risk Assessment Tool"
    fallRisk: {
      age: '',
      fallHistory: false,
      // ebu = elimination, bowel and urine
      ebu: '',
      medications: '',
      // pce = patient care equipment
      pce: '', // one present, two present, or 3 or more present
      mobility: [],
      cognition: [],
    },
    fallScore: '',
    mobilityAndTransfers: '',
    assistiveDevices: [],
  },

  // Gastrointestinal
  gastrointestinal: {
    bowelSounds: {
      ruq: '', // hypoactive, hyperactive, absent
      rlq: '',
      luq: '',
      llq: '',
    },
    dateLastBM: '',
    nausea: false, // yes (true), no (false)
    emesis: '', // small, medium, large
    incontinence: false,
    ostomy: {
      stomaSite: '', // pink, beefy red, pale, purple
      output: '', // loose, watery, formed
    },
    hemorrhoids: false, // present (true), absent (false)
  },

  // Genitourinary
  genitourinary: {
    urineColor: '',
    urineCharacteristics: [],
    urinaryPattern: [],
    foley: {
      justification: '',
      securement: '',
    },
  },

  // Psychosocial
  psychosocial: {
    mood: [],
    suicidal: false,
  },

  // Integumentary (wounds)
  integumentary: {
    skinAppearance: [],
    wounds: {
      location: '',
      staging: '',
      care: [],
    },
  },
};
