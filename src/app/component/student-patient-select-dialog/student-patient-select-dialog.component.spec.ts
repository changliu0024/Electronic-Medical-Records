import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentPatientSelectDialogComponent } from './student-patient-select-dialog.component';

describe('StudentPatientSelectDialogComponent', () => {
  let component: StudentPatientSelectDialogComponent;
  let fixture: ComponentFixture<StudentPatientSelectDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentPatientSelectDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StudentPatientSelectDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
