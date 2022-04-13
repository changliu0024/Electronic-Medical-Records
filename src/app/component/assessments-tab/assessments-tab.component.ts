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
import { FormBuilder, FormGroup } from '@angular/forms';
import { TabComponent } from 'src/app/shared/tab.component';
import { Assessment, Integumentary } from 'src/app/type/assessment.type';

@Component({
  selector: 'app-assessments-tab',
  templateUrl: './assessments-tab.component.html',
  styleUrls: ['./assessments-tab.component.scss']
})
export class AssessmentsTabComponent extends TabComponent implements OnInit {

  @Input() assessments: Assessment[] = [];

  /**
   * Overarching nursing assessment form
   * 
   * Notes:
   *  o emr-checkbox-group elements should not include a "WNL" option; the "WNL" option will be
   *    implemented on its own in the component.
   */
  form = this.fb.group({
    // Cardiovascular
    cardiovascular: this.fb.group({
      heartTones: this.fb.group({
        pulsePattern: [''],
        heartTones: [''],
        rhythm: [''],
      }),
      edema: this.fb.group({
        jvd: false,  // presence of JVD
        gnpe: false, // generalized non-pitting edema
        pittingEdema: this.fb.group({
          rightHand: [''],
          rightFoot: [''],
          leftFoot: [''],
          leftHand: [''],
        })
      }),
      generalizedPerfusion: [''],
      capRefill: false,
      pulses: this.fb.group({
        rue: [''],
        rle: [''],
        lue: [''],
        lle: [''],
      })
    }),

    // Respiratory
    respiratory: this.fb.group({
      respiratoryPattern: this.fb.group({
        regularRhythm: false,
        quality: [''],
      }),
      lungSounds: this.fb.group({
        rul: [''],  // wnl, coarse rhonchi, crackles/rales, wheezes expiratory, wheezes inspiratory, other
        rll: [''],
        rml: [''],
        lul: [''],
        lll: [''],
      }),
      cough: false,
      coughDescriptor: [''],  // productive, nonproductive, dry
      productiveDescriptor: this.fb.group({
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
        pce: [''],  // one present, two present, or 3 or more present
        mobility: this.fb.group({
          assistance: false,  // "requires assistance..."
          gait: false,  // "unsteady gait"
          impairment: false,  // "visual or auditory impairment affecting mobility"
        }),
        cognition: this.fb.group({
          awareness: false, // "altered awareness of immediate physical environment"
          impulsive: false, // "impulsive"
          understanding: false, // "lack of understanding of one's physical and cognitive limitations"
        })
      }),
      mobility: [''],
      assistiveDevices: this.fb.group({
        gaitBelt: false,
        walker: false,
        cane: false,
        trapeze: false
      })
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
      nausea: false,  // yes (true), no (false)
      emesis: [''],  // small, medium, large
      incontinence: false,
      ostomy: this.fb.group({
        stomaSite: [''],  // pink, beefy red, pale, purple
        output: [''],  // loose, watery, formed
      }),
      hemorrhoids: false, // present (true), absent (false)
    }),
    
    // Genitourinary
    genitourinary: this.fb.group({
      urineColor: [''],
      urineCharacteristics: this.fb.group({
        cloudy: false,
        sediment: false,
        odor: false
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
      })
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
      })
    }),
  })

  constructor(private fb: FormBuilder) { 
    super();
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    this.form.enable();

    let assessment = new Assessment(

      // this.getIntegumentary();
    );

    this.getIntegumentary();

    // Object.assign(assessment, this.form.value)
    // this.assessments.push(assessment);
   
    // this.assessments = ([] as any[]).concat(this.assessments);
    // this.updatePatient("assessments", this.assessments)

    // this.form.reset();
    // alert("Assessment submitted!")
  }

  getIntegumentary(): Integumentary {
    let integumentary = new Integumentary();

    // Skin appearance
    let skinAppearanceData = this.integumentaryFormGroup.get("skinAppearance")?.value
    let skinAppearance = Object.keys(skinAppearanceData).filter(key => {
      return skinAppearanceData[key] == true;
    })
    integumentary.setSkinAppearance(skinAppearance);

    // Location
    integumentary.setLocation(this.getValue(this.integumentaryFormGroup.get("location")?.value));

    // Staging
    integumentary.setStaging(this.getValue(this.integumentaryFormGroup.get("staging")?.value));

    // Care appearance
    // let skinAppearanceData = this.integumentaryFormGroup.get("skinAppearance")?.value
    // let skinAppearance = Object.keys(skinAppearanceData).filter(key => {
    //   return skinAppearanceData[key] == true;
    // })
    // integumentary.setSkinAppearance(skinAppearance);


    
    console.log(integumentary)
    // Object.assign(integumentary, obj)
    return integumentary
  }

  getValue(str: string): string {
    return (str && str.trim() != "") ? str : "N/A";
  }


  get cardiovascularFormGroup(): FormGroup {
    return this.form.controls.cardiovascular as FormGroup;
  }

  get respiratoryFormGroup(): FormGroup {
    return this.form.controls.respiratory as FormGroup;
  }

  get neurologicalFormGroup(): FormGroup {
    return this.form.controls.neurological as FormGroup;
  }

  get musculoskeletalFormGroup(): FormGroup {
    return this.form.controls.musculoskeletal as FormGroup;
  }

  get gastrointestinalFormGroup(): FormGroup {
    return this.form.controls.gastrointestinal as FormGroup;
  }
  
  get genitourinaryFormGroup(): FormGroup {
    return this.form.controls.genitourinary as FormGroup;
  }

  get psychosocialFormGroup(): FormGroup {
    return this.form.controls.psychosocial as FormGroup;
  }

  get integumentaryFormGroup(): FormGroup {
    return this.form.controls.integumentary as FormGroup;
  }

  get drainsAndTubesFormGroup(): FormGroup {
    return this.form.controls.drainsAndTubes as FormGroup;
  }

}
