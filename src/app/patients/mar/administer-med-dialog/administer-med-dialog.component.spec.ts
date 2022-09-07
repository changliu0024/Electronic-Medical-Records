import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministerMedDialogComponent } from './administer-med-dialog.component';

describe('VerifyPatientDialogComponent', () => {
  let component: AdministerMedDialogComponent;
  let fixture: ComponentFixture<AdministerMedDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministerMedDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdministerMedDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
