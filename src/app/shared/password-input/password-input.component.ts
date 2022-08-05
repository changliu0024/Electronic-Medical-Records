import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';

@Component({
  selector: 'app-password-input',
  templateUrl: './password-input.component.html',
  styleUrls: ['./password-input.component.scss']
})
export class PasswordInputComponent implements OnInit {

  /**
   * The control for the password input.
   */
  @Input() control: UntypedFormControl = new UntypedFormControl();

  /**
   * The text to show in the form field.
   */
  @Input() label: string = '';

  /**
   * The text to show below the form field.
   */
  @Input() hint?: string;

  /**
   * Function to run whenever a key is pressed.
   */
  @Input() keyupHandler?: Function;

  /**
   * Flag indicating whether or not to hide the password.
   */
  hidePassword: boolean = true;

  constructor() { }

  ngOnInit(): void {
  }

  get hasHint(): boolean {
    return this.hint != null && this.hint != '';
  }

}
