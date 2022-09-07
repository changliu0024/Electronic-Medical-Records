import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicationScheduleComponent } from './medication-schedule.component';

describe('MedicationScheduleComponent', () => {
  let component: MedicationScheduleComponent;
  let fixture: ComponentFixture<MedicationScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MedicationScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicationScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
