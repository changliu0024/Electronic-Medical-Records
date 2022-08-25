import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientHistoryFormComponent } from './history-and-physical-tab.component';

describe('PatientHistoryFormComponent', () => {
  let component: PatientHistoryFormComponent;
  let fixture: ComponentFixture<PatientHistoryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PatientHistoryFormComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientHistoryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
