import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicationDialogComponent } from './med-dialog.component';

describe('MedDialogComponent', () => {
  let component: MedicationDialogComponent;
  let fixture: ComponentFixture<MedicationDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MedicationDialogComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicationDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
