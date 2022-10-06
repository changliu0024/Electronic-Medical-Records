import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { AuthService } from 'src/app/shared/services/auth.service';
import { MedicationService } from 'src/app/shared/services/medication.service';
import { ToastService } from 'src/app/shared/services/toast.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { MockAuthService } from 'src/testing/mock-services/auth.service';
import { MockMedicationService } from 'src/testing/mock-services/medication.service';
import { MockToastService } from 'src/testing/mock-services/toast.service';

import { MedicationsPageComponent } from './medications-page.component';

describe('MedicationListComponent', () => {
  let component: MedicationsPageComponent;
  let fixture: ComponentFixture<MedicationsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MedicationsPageComponent],
      imports: [
        SharedModule,
        ProgressSpinnerModule,
        ButtonModule,
        CheckboxModule,
        TableModule,
        InputTextModule,
      ],
      providers: [
        { provide: AuthService, useClass: MockAuthService },
        { provide: MedicationService, useClass: MockMedicationService },
        { provide: ToastService, useClass: MockToastService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicationsPageComponent);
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
