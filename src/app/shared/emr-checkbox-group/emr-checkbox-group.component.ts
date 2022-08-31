import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { CheckboxOption, FormOption } from 'src/app/shared/models/form-option.model';

/**
 * Component to help manage multi-select form inputs. It generates a list
 * of checkboxes, with each checkbox associated with an option and a FormControl
 * that takes a boolean value. The component is compatible with "Set All WNL" checkboxes,
 * meaning that if the checkbox group is specified to have a "WNL" option, it will
 * enable/disable the other checkboxes if the "WNL option is checked."
 *
 * To see examples where this component is used, visit some of the classes that extend the
 * AssessmentForm class (e.g. Neurological, Genitourinary, Musculoskeletal).
 *
 * Note: WNL = "Within Normal Limits"
 */
@Component({
  selector: 'emr-checkbox-group',
  templateUrl: './emr-checkbox-group.component.html',
  styleUrls: ['./emr-checkbox-group.component.scss'],
})
export class EmrCheckboxGroupComponent implements OnInit {
  // General Inputs

  /**
   * Controls whether or not to display the "WNL" checkbox.
   */
  @Input() hasWNL: boolean = false;

  /**
   * Label that describes to the user what the input is for.
   */
  @Input() label: string = '';

  // Form control inputs

  /**
   * The value that should automatically fill the form input when "Within Normal Limits" (WNL)
   * is checked.
   */
  @Input() default: any;

  /**
   * Used to toggle whether the form group is within normal limits or not. If true,
   * all of the FormControls within the FormGroup will be set to false.
   */
  @Input() wnl: boolean = false;

  /**
   * The label to display next to the checkbox representing the default option.
   */
  @Input() wnlLabel: string = ''; // label for the default option

  /**
   * The options that will be displayed next to the checkboxes.
   */
  @Input() options: FormOption[] = [];

  /**
   * Emits when the "WNL" checkbox is changed.
   */
  @Output() wnlChange = new EventEmitter<boolean>();

  @Input() control: UntypedFormControl = new UntypedFormControl();

  constructor() {}

  /**
   * Sets the components wnl property to true if the "wnl" checkbox defaults to being checked.
   */
  ngOnInit(): void {
    if (this.default == 'true') {
      this.wnl = true;
    } else {
      this.wnl = false;
    }
  }

  /**
   * Tells the FormControl to change based on whether the WNL property is set
   * or not. This runs each time the "Set All WNL" box is checked, and re-configures
   * the component according to the value of the wnl property.
   */
  ngOnChanges(): void {
    this.toggleWNL();
  }

  /**
   * Toggles the wnl property. Enables/disables input and autofills/clears
   * the default value depending on the value of the WNL checkbox.
   */
  toggleWNL() {
    if (this.wnl) {
      this.control.setValue(this.default, { onlySelf: true });
      this.control.disable();
    } else {
      this.control.enable({ onlySelf: true });
      this.control.setValue([], { onlySelf: true });
    }

    this.wnlChange.emit(this.wnl);
  }
}
