import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
} from '@angular/forms';
import { buildValidators, FormSchema } from '../dynamic-form.schema';
import { DynamicFormServiceService } from '../../services/dynamic-form-service.service';


@Component({
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.scss',
  standalone: false
})
export class DynamicFormComponent implements OnChanges {
  
  @Input({ required: true }) schema: FormSchema | undefined;
  @Output() formSubmit = new EventEmitter<Record<string, unknown>>();
  form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    public dynamicFormService: DynamicFormServiceService
  ) {
    this.form = this.fb.group({});
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['schema'] && this.schema) {
      this.form = this.buildFormGroup(this.schema);
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      const processedValue = this.processFormValue(this.form.getRawValue());
      this.formSubmit.emit(processedValue);
    } else {
      this.form.markAllAsTouched();
    }
  }
  
  // ... (rest of the component logic remains the same) ...
  private buildFormGroup(schema: FormSchema): FormGroup {
    const group = this.fb.group({});
    for (const control of schema.controls) {
      const validatorFns = buildValidators(control.validators || {}, control);

      if (control.type === 'multiselect') {
        const formArray = this.fb.array(
          control.options?.map(() => this.fb.control(
            { value: false, disabled: !!control.disabled },
          )) || [],
          validatorFns
        );
        group.addControl(control.name, formArray);
      } else {
        const defaultValue = control.defaultValue ?? '';
        const formControl = this.fb.control(
          {
            value: control.type === 'checkbox' ? defaultValue ?? false : defaultValue ?? '',
            disabled: control.disabled 
          },
          validatorFns,
        );
        group.addControl(control.name, formControl);
      }
    }
    return group;
  }

  private processFormValue(formValue: Record<string, any>): Record<string, unknown> {
    if (!this.schema) return formValue;

    const processedValue = { ...formValue };

    for (const controlSchema of this.schema.controls) {
      if (controlSchema.type === 'multiselect' && processedValue[controlSchema.name]) {
        const valueArray = processedValue[controlSchema.name];
        
        processedValue[controlSchema.name] = controlSchema.options
          ?.filter((option, index) => valueArray[index])
          .map(option => option) || [];
      }
    }
    return processedValue;
  }
}