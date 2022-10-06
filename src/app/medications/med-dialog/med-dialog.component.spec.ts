import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { SharedModule } from 'src/app/shared/shared.module';
import { mockMedication } from 'src/testing/mock-data/medications';

import { MedicationDialogComponent } from './med-dialog.component';

describe('MedDialogComponent', () => {
  let component: MedicationDialogComponent;
  let fixture: ComponentFixture<MedicationDialogComponent>;
  const dynamicDialogRefStub: Partial<DynamicDialogRef> = {
    close() {},
  };
  const dynamicDialogConfigStub: Partial<DynamicDialogConfig> = {
    data: {
      action: 'Create',
      med: mockMedication,
      ids: ['med1', 'med2'],
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MedicationDialogComponent],
      imports: [ReactiveFormsModule, SharedModule, ButtonModule, DropdownModule],
      providers: [
        { provide: DynamicDialogRef, useValue: dynamicDialogRefStub },
        { provide: DynamicDialogConfig, useValue: dynamicDialogConfigStub },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicationDialogComponent);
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
