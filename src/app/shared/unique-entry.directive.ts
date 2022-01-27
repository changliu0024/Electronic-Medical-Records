/**
 * unique-entry.directive.ts
 * 
 * A validator directive that takes a list to check if a given input is present in the
 * list or not. Raises a validation error if the given input is already in the list.
 */

import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator, ValidatorFn } from '@angular/forms';

@Directive({
  selector: '[uniqueEntry]',
  providers: [{provide: NG_VALIDATORS, useExisting: UniqueEntryValidatorDirective, multi: true}]
})
export class UniqueEntryValidatorDirective implements Validator {

  // The list to check the input against
  @Input('uniqueEntry') list: string[] = [];

  constructor() { }

  validate(control: AbstractControl): ValidationErrors | null {
    return this.list.length > 0 ? uniqueEntryValidator(this.list)(control)
                                : null            
  }
}

export function uniqueEntryValidator(list: any[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const notUnique = list.includes(control.value);
    return notUnique ? {uniqueEntry: {value: control.value}} : null;
  };
}