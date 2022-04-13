import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { FormOption } from 'src/app/type/form-option.type';

@Component({
  selector: 'emr-checkbox',
  templateUrl: './emr-checkbox.component.html',
  styleUrls: ['./emr-checkbox.component.scss']
})
export class EmrCheckboxComponent implements OnInit {

  /** General Inputs */
  @Input() label: string = "";  // Label for user to read what input is for
  @Input() description: string = "" // Text to put next to checkbox

  /** Form control inputs */
  @Input() control: FormControl = new FormControl();  // Form control to get value for

  constructor() { }

  ngOnInit(): void {}
}
