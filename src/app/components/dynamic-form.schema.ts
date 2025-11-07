import { Validators } from '@angular/forms';

export interface FormValidators {
  requiredTrue?: string;
  email?: string;
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  pattern?: { value: string | RegExp; message: string };
  required?: { message: string }
}

export interface FormOption {
  label: string;
  value: string | number | boolean;
}

export interface FormControlSchema {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'textarea' | 'dropdown' | 'multiselect' | 'radio' | 'date' | 'checkbox';
  placeholder?: string;
  options?: FormOption[];
  validators?: FormValidators;
  required?: boolean;
  readonly?: boolean;
  hidden?: boolean;
  disabled?: boolean;
  defaultValue?: any;
  multiselect?: boolean
}

export interface FormSchema {
  title: string;
  controls: FormControlSchema[];
}

export function buildValidators(schema: FormValidators, control: FormControlSchema) {
  const validatorFns: ((control: any) => any)[] = [];
  if (schema.required || control.required) {
    validatorFns.push(Validators.required);
  }
  if (schema.requiredTrue) {
    validatorFns.push(Validators.requiredTrue);
  }
  if (schema.email) {
    validatorFns.push(Validators.email);
  }
  if (schema.minLength) {
    validatorFns.push(Validators.minLength(schema.minLength.value));
  }
  if (schema.maxLength) {
    validatorFns.push(Validators.maxLength(schema.maxLength.value));
  }
  if (schema.pattern) {
    validatorFns.push(Validators.pattern(schema.pattern.value));
  }
  return validatorFns;
}