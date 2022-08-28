/**
 * assessments-tab.component.ts
 *
 * The nursing assessments tab contains several child components, each
 * which handle the form for each assessment category. The assessment
 * tab and the child components communicate via two-way data binding:
 * the assessment tab contains the Assessment object, which is passed to
 * and altered by the child (form handler) components. This enables the
 * inputs to the forms to immediately update the main Assessment object.
 */

import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { NURSING_ASSESSMENTS_FIELD } from 'src/app/global';
import { AuthService } from 'src/app/services/auth.service';
import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { Assessment } from 'src/app/types/assessment.type';
import { formToAssessment } from './assessment-converter.helper';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';

export interface FormControlData {
  control: UntypedFormControl;
  default: string;
  wnl: any;
}

@Component({
  selector: 'app-assessments-tab',
  templateUrl: './assessments-tab.component.html',
  styleUrls: ['./assessments-tab.component.scss'],
})
export class AssessmentsTabComponent extends PatientDashboardTabComponent implements OnInit {
  @Input() assessments: Assessment[] = [];

  /**
   * Overarching nursing assessment form
   *
   * Notes:
   *  o emr-checkbox-group elements should not include a "WNL" option; the "WNL" option will be
   *    implemented on its own in the component.
   */
  form = this.fb.group({
    // Date
    date: [''],

    // Cardiovascular
    cardiovascular: this.fb.group({
      heartTones: this.fb.group({
        pulsePattern: false, // is pulse pattern irregular?
        heartTones: [''], // murmur, gallup
        rhythm: [''], // NSR, atrial fibrillation, PVC's, PAC's, SVT, Atrial flutter, other
        otherRhythm: [''], // for nurse to fill out if rhythm is "Other"
      }),
      edema: this.fb.group({
        jvd: false, // presence of JVD
        gnpe: false, // generalized non-pitting edema
        pittingEdema: this.fb.group({
          rightHand: [''],
          rightFoot: [''],
          leftFoot: [''],
          leftHand: [''],
        }),
      }),
      generalizedPerfusion: [''], // cold, pale, cyanotic, palpitations
      capRefill: false, // is cap refill > 3 seconds?
      pulses: this.fb.group({
        rue: [''], // +3 strong, +2 normal, +1 weak, thready, 0 absent
        rle: [''],
        lue: [''],
        lle: [''],
      }),
    }),

    // Respiratory
    respiratory: this.fb.group({
      respiratoryPattern: this.fb.group({
        irregularRhythm: false,
        quality: [''],
      }),
      lungSounds: this.fb.group({
        rul: [''], // wnl, coarse rhonchi, crackles/rales, wheezes expiratory, wheezes inspiratory, other
        otherRul: [''], // for nurse to fill out if lung sound is "Other"
        rll: [''],
        otherRll: [''],
        rml: [''],
        otherRml: [''],
        lul: [''],
        otherLul: [''],
        lll: [''],
        otherLll: [''],
      }),
      cough: false,
      coughDescription: [''], // productive, nonproductive, dry
      productiveDescription: this.fb.group({
        scant: false,
        moderate: false,
        large: false,
        purulent: false,
        bloodTinged: false,
        black: false,
        green: false,
        yellow: false,
        thick: false,
        thin: false,
        tenacious: false,
      }),
    }),

    // Neurological
    neurological: this.fb.group({
      loc: [''], // lethargic, somnolent
      orientation: this.fb.group({
        // Not to person/place/time/situation
        person: false,
        place: false,
        time: false,
        situation: false,
      }),
      extremityMovement: [''],
      handGrips: [''], // moderate, weak
      lePushPull: [''], // moderate, weak
      pupillaryResponse: [''], // sluggish, absent
      pupillaryDilation: this.fb.group({
        left: [''], // 2mm, 4mm, 6mm, 8mm
        right: [''],
      }),
      gcss: [''], // AKA Glasgow Coma Scale score
      sensation: this.fb.group({
        rue: [''], // numbness, tingling, full sensation
        rle: [''],
        lle: [''],
        lue: [''],
      }),
      tremors: this.fb.group({
        // RUE, RLE, LLE, LUE
        rue: false,
        rle: false,
        lle: false,
        lue: false,
      }),
    }),

    // Musculoskeletal
    musculoskeletal: this.fb.group({
      // Refer to the "Johns Hopkins Fall Risk Assessment Tool"
      fallRisk: this.fb.group({
        age: [''],
        fallHistory: false,
        // ebu = elimination, bowel and urine
        ebu: [''],
        medications: [''],
        // pce = patient care equipment
        pce: [''], // one present, two present, or 3 or more present
        mobility: this.fb.group({
          assistance: false, // "requires assistance..."
          gait: false, // "unsteady gait"
          impairment: false, // "visual or auditory impairment affecting mobility"
        }),
        cognition: this.fb.group({
          awareness: false, // "altered awareness of immediate physical environment"
          impulsive: false, // "impulsive"
          understanding: false, // "lack of understanding of one's physical and cognitive limitations"
        }),
      }),
      fallScore: [''],
      mobilityAndTransfers: [''],
      assistiveDevices: this.fb.group({
        gaitBelt: false,
        walker: false,
        cane: false,
        trapeze: false,
      }),
    }),

    // Gastrointestinal
    gastrointestinal: this.fb.group({
      bowelSounds: this.fb.group({
        ruq: [''], // hypoactive, hyperactive, absent
        rlq: [''],
        luq: [''],
        llq: [''],
      }),
      dateLastBM: [''],
      nausea: false, // yes (true), no (false)
      emesis: [''], // small, medium, large
      incontinence: false,
      ostomy: this.fb.group({
        stomaSite: [''], // pink, beefy red, pale, purple
        output: [''], // loose, watery, formed
      }),
      hemorrhoids: false, // present (true), absent (false)
    }),

    // Genitourinary
    genitourinary: this.fb.group({
      urineColor: [''],
      urineCharacteristics: this.fb.group({
        cloudy: false,
        sediment: false,
        odor: false,
      }),
      urinaryPattern: this.fb.group({
        frequency: false,
        nocturia: false,
        dysuria: false,
        incontinence: false,
        retention: false,
      }),
      foley: this.fb.group({
        justification: [''],
        securement: [''],
      }),
    }),

    // Psychosocial
    psychosocial: this.fb.group({
      mood: this.fb.group({
        nonInteractive: false,
        elated: false,
        tearful: false,
        anxious: false,
        agitated: false,
        withdrawn: false,
        flat: false,
      }),
      suicidal: false,
    }),

    // Integumentary (wounds)
    integumentary: this.fb.group({
      skinAppearance: this.fb.group({
        diaphoresis: false,
        pallor: false,
        poorTurgor: false,
        cool: false,
        modeling: false,
        jaundice: false,
      }),
      wounds: this.fb.group({
        location: [''],
        staging: [''],
        care: this.fb.group({
          abd: false,
          gauze: false,
          dressingChange: false,
          pharmAgent: false,
          steriStrips: false,
          staples: false,
          wellApproximated: false,
          dehiscence: false,
        }),
      }),
    }),
  });

  constructor(
    private patientStore: PatientDashboardStore,
    private fb: UntypedFormBuilder,
    private authService: AuthService
  ) {
    super(patientStore);
  }

  ngOnInit(): void {}

  onSubmit(): void {
    this.form.enable();

    let assessment = formToAssessment(this.form);
    this.assessments.push(assessment);

    this.assessments = ([] as any[]).concat(this.assessments);
    this.updatePatient(NURSING_ASSESSMENTS_FIELD, this.assessments);

    this.form.reset();
  }

  /**
   * @returns Whether or not current user has admin role.
   */
  get isAdmin(): boolean {
    return this.authService.isCurrentUserAdmin;
  }

  get dateFormControl(): UntypedFormControl {
    return this.form.controls.date as UntypedFormControl;
  }

  get cardiovascularFormGroup(): UntypedFormGroup {
    return this.form.controls.cardiovascular as UntypedFormGroup;
  }

  get respiratoryFormGroup(): UntypedFormGroup {
    return this.form.controls.respiratory as UntypedFormGroup;
  }

  get neurologicalFormGroup(): UntypedFormGroup {
    return this.form.controls.neurological as UntypedFormGroup;
  }

  get musculoskeletalFormGroup(): UntypedFormGroup {
    return this.form.controls.musculoskeletal as UntypedFormGroup;
  }

  get gastrointestinalFormGroup(): UntypedFormGroup {
    return this.form.controls.gastrointestinal as UntypedFormGroup;
  }

  get genitourinaryFormGroup(): UntypedFormGroup {
    return this.form.controls.genitourinary as UntypedFormGroup;
  }

  get psychosocialFormGroup(): UntypedFormGroup {
    return this.form.controls.psychosocial as UntypedFormGroup;
  }

  get integumentaryFormGroup(): UntypedFormGroup {
    return this.form.controls.integumentary as UntypedFormGroup;
  }

  get drainsAndTubesFormGroup(): UntypedFormGroup {
    return this.form.controls.drainsAndTubes as UntypedFormGroup;
  }
}
