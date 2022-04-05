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


import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Assessment } from 'src/app/type/assessment.type';

@Component({
  selector: 'app-assessments-tab',
  templateUrl: './assessments-tab.component.html',
  styleUrls: ['./assessments-tab.component.scss']
})
export class AssessmentsTabComponent implements OnInit {

  /**
   * Overarching nursing assessment form
   * 
   * Notes:
   *  o Checkbox forms should not include a "WNL" option; the "WNL" option will be
   *    implemented on its own in the emr-input component.
   */
  form = this.fb.group({
    // Cardiovascular
    cardiovascular: this.fb.group({
      heartTones: this.fb.group({
        pulsePattern: ['', Validators.required],
        pulseQuality: ['', Validators.required],
        rhythm: ['', Validators.required],
      })
    }),

    // Respiratory
    respiratory: this.fb.group({
      respiratoryPattern: this.fb.group({
        rhythm: ['', Validators.required],
        quality: ['', Validators.required],
      }),
      lungSounds: this.fb.group({
        rul: ['', Validators.required],
        rll: ['', Validators.required],
        rml: ['', Validators.required],
        lul: ['', Validators.required],
        lll: ['', Validators.required],
      }),
      cough: ['', Validators.required],
    }),

    // Neurological
    neurological: this.fb.group({

    }),

    // Musculoskeletal
    musculoskeletal: this.fb.group({
      fallScale: ['', Validators.required],
      mobility: ['', Validators.required],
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
        ruq: ['', Validators.required], // hypoactive, hyperactive, absent
        rlq: ['', Validators.required],
        luq: ['', Validators.required],
        llq: ['', Validators.required],
      }),
      dateLastBM: ['', Validators.required],
      nausea: ['', Validators.required],  // yes, no
      emesis: ['', Validators.required],  // small, medium, large
      bowelControl: ['', Validators.required],  // continence, incontinence
      ostomy: this.fb.group({
        stomaSite: ['', Validators.required],  // pink, beefy red, pale, purple
        output: ['', Validators.required],  // loose, watery, formed
      }),
      hemorrhoids: ['', Validators.required], // present, absent
    }),
    
    // Genitourinary
    genitourinary: this.fb.group({
      urineColor: ['', Validators.required],
      urineCharacteristics: this.fb.group({
        cloudy: false,
        sediment: false,
        odor: false
      }),
      urinaryPattern: ['', Validators.required],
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
        withdrawn: false,
        flat: false,
      }),
      suicidal: ['', Validators.required], 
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

    // Drains/Tubes
    drainsAndTubes: this.fb.group({

    }),
  })

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  onSubmit(): void {
    this.form.enable();
    console.log(this.form.value)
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
