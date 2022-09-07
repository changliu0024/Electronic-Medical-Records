import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientListDialogComponent } from './patient-list-dialog.component';

describe('PatientListDialogComponent', () => {
  let component: PatientListDialogComponent;
  let fixture: ComponentFixture<PatientListDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientListDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientListDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
