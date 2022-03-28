import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyPatientDialogComponent } from './verify-patient-dialog.component';

describe('VerifyPatientDialogComponent', () => {
  let component: VerifyPatientDialogComponent;
  let fixture: ComponentFixture<VerifyPatientDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VerifyPatientDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VerifyPatientDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
