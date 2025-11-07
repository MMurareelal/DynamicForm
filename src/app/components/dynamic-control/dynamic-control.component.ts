import {
  Component,
  Input,
} from '@angular/core';
import { 
  AbstractControl, 
  FormArray, 
  FormControl, 
} from '@angular/forms';
import { FormControlSchema } from '../dynamic-form.schema';

@Component({
  selector: 'app-dynamic-control',
  templateUrl: './dynamic-control.component.html',
  styleUrl: './dynamic-control.component.scss',
  standalone: false
})
export class DynamicControlComponent {
  @Input({ required: true }) controlSchema!: FormControlSchema;
  @Input({ required: true }) control!: AbstractControl;

  get formControl(): FormControl | null {
    return this.control as FormControl | null;
  }

  get formArray(): FormArray | null {
    return this.control as FormArray | null;
  }

  public getControlAsFormControl(control: AbstractControl): FormControl {
    return control as FormControl;
  }

  get id(): string {
    return this.controlSchema.name;
  }

  get errorId(): string {
    return `${this.controlSchema.name}-error`;
  }

  get isInvalid(): boolean {
    return this.control.invalid && (this.control.touched || this.control.dirty);
  }

  get errorMessage(): string | null | undefined {
    const schemaValidators = this.controlSchema.validators;

    if (!this.isInvalid || !this.control.errors || !schemaValidators) {
      return null;
    }

    const errorKey = Object.keys(this.control.errors)[0];

    switch (errorKey) {
      case 'required':
        return schemaValidators.required?.message;
      case 'requiredTrue':
        return schemaValidators.requiredTrue;
      case 'email':
        return schemaValidators.email;
      case 'minlength':
        return schemaValidators.minLength?.message;
      case 'maxlength':
        return schemaValidators.maxLength?.message;
      case 'pattern':
        return schemaValidators.pattern?.message;
      default:
        return 'Invalid field.';
    }
  }

  get describedById(): string {
    return this.errorMessage ? this.errorId : '';
  }
}