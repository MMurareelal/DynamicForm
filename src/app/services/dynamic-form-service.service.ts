import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { FormSchema } from '../components/dynamic-form.schema';

@Injectable({
  providedIn: 'root'
})
export class DynamicFormServiceService {
  formSchema: FormSchema = {
    title: "User Registration",
    controls: [
      {
        label: "Full Name",
        name: "fullName",
        type: "text",
        required: true,
        validators: {
          required: {
            message: "Full Name is required."
          },
          maxLength: {
            value: 20,
            message: "You've reached the maximum length allowed"
          }
        },
        readonly: false,
        disabled: false,
        hidden: false
      },
      {
        label: "Email",
        name: "email",
        type: "text",
        required: true,
        validators: {
          pattern: {
            value: "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$",
            message: "Invalid email address",
          },
          required: {
            message: "Email is required."
          }
        },
        defaultValue: "murareelalm@gmail.com",
        disabled: false,
        readonly: true
      },
      {
        label: "Date of Birth",
        name: "dob",
        type: "date"
      },
      {
        label: "Gender",
        name: "gender",
        type: "dropdown",
        options: [
          {label: "Male", value: "Male" },
          {label: "Female", value: "Female" },
          {label: "Others", value: "Others" }
        ],
        required: true
      },
      {
        label: "Skills",
        name: "skills",
        type: "dropdown",
        options: [
          {label: "HTML", value: "HTML" },
          {label: "CSS", value: "CSS" },
          {label: "Javascript", value: "Javascript" }
        ],
        required: true,
        multiselect: true
      },
      {
        label: "Hobbies",
        name: "hobbies",
        type: "multiselect",
        options: [
          {label: "Reading", value: "Reading" },
          {label: "Sports", value: "Sports" },
          {label: "Music", value: "Music" },
          {label: "Travel", value: "Travel" }
        ]
      },
      {
        label: "Subscribe to newsletter",
        name: "subscribe",
        type: "checkbox"
      },
      {
        label: "About Yourself",
        name: "about",
        type: "textarea"
      }
    ]
  };

  formSchema2 = JSON.parse(JSON.stringify({
    title: "Business Registration",
    controls: [
      {
        label: "Company Name",
        name: "fullName",
        type: "text",
        required: true,
        validators: {
          required: {
            message: "Company Name is required."
          },
          pattern: {
            value: "^[a-zA-Z' -]+$",
            message: "Enter a valid company name"
          }
        },
        readonly: false,
        disabled: false,
        hidden: false
      },
      {
        label: "Email",
        name: "email",
        type: "text",
        required: true,
        validators: {
          pattern: {
            value: "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$",
            message: "Invalid email address",
          },
          required: {
            message: "Email is required."
          }
        },
        defaultValue: "murareelalm@gmail.com",
        disabled: true,
        readonly: false
      },
      {
        label: "Date of Birth",
        name: "dob",
        type: "date"
      },
      {
        label: "Gender",
        name: "gender",
        type: "dropdown",
        options: [
          {label: "Male", value: "Male" },
          {label: "Female", value: "Female" },
          {label: "Others", value: "Others" }
        ],
        required: true
      },
      {
        label: "Domain",
        name: "domain",
        type: "dropdown",
        options: [
          { label: "Tech", value: "Tech"},
          { label: "Robotics", value: "Robotics"},
          { label: "Machinery", value: "Machinery"},
        ],
        required: true,
        multiselect: true
      },
      {
        label: "Agree to terms and conditions",
        name: "termscondition",
        type: "checkbox",
        validators: {
          requiredTrue: true
        }
      },
      {
        label: "Details about the business",
        name: "about",
        type: "textarea"
      }
    ]
  }));
  constructor() { }

  getFormSchema() {
    return of({      
      schema:this.formSchema,
      schema2: this.formSchema2 
    });
  }
}
