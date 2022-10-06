import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarModule } from 'primeng/calendar';
import { CheckboxModule } from 'primeng/checkbox';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';

import { EmrInputComponent } from './emr-input.component';

describe('EmrInputComponent', () => {
  let component: EmrInputComponent;
  let fixture: ComponentFixture<EmrInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmrInputComponent],
      imports: [
        InputTextModule,
        InputTextareaModule,
        InputNumberModule,
        DropdownModule,
        CalendarModule,
        CheckboxModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmrInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
