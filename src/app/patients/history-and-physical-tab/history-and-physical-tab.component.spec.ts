import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryAndPhysicalTabComponent } from './history-and-physical-tab.component';

describe('PatientHistoryFormComponent', () => {
  let component: HistoryAndPhysicalTabComponent;
  let fixture: ComponentFixture<HistoryAndPhysicalTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HistoryAndPhysicalTabComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HistoryAndPhysicalTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
