import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DynamicControlComponent } from './dynamic-control.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormControl } from '@angular/forms'; // Import FormControl for testing

describe('DynamicControlComponent', () => {
  let component: DynamicControlComponent;
  let fixture: ComponentFixture<DynamicControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicControlComponent],
      imports: [ReactiveFormsModule, CommonModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicControlComponent);
    component = fixture.componentInstance;

    // Provide mock inputs required by the component
    component.control = new FormControl('');
    component.controlSchema = {
      name: 'test',
      label: 'Test',
      type: 'text',
      required: true
    };
    
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});