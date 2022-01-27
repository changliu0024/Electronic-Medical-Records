import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator, ValidatorFn } from '@angular/forms';

@Directive({
  selector: '[uniqueEntry]',
  providers: [{provide: NG_VALIDATORS, useExisting: UniqueEntryValidatorDirective, multi: true}]
})
export class UniqueEntryValidatorDirective implements Validator {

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