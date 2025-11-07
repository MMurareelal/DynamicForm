import { Component, OnInit } from '@angular/core';
// Remove RouterOutlet and DynamicFormComponent from imports
import { DynamicFormServiceService } from './services/dynamic-form-service.service';
import { FormSchema } from './components/dynamic-form.schema';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: false
})
export class AppComponent implements OnInit {
  title = 'dynamic-form';
  schema!: FormSchema;
  schema2!: FormSchema;

  constructor(private readonly dynamicFormService: DynamicFormServiceService) {}

  ngOnInit(): void {
    this.getFormSchema();
  }

  getFormSchema() {
    this.dynamicFormService.getFormSchema().subscribe(formSchemas => {
      this.schema = formSchemas.schema;
      this.schema2 = formSchemas.schema2;
    })
  }

  showFormOutput(formData: any) {
    console.log(formData);
  }
}