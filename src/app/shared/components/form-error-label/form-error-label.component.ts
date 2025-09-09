import { FormUtils } from '@/utils/form-utils';
import { Component, Input } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'form-error-label',
  templateUrl: './form-error-label.component.html',
  styleUrls: ['./form-error-label.component.css']
})
export class FormErrorLabelComponent {
  @Input() control: AbstractControl | null = null;

  getErrorMessage() {
    const errors: ValidationErrors = this.control?.errors || {};

    return this.control?.touched && Object.keys(errors).length > 0
      ? FormUtils.getTextError(errors)
      : null;
  }
}
