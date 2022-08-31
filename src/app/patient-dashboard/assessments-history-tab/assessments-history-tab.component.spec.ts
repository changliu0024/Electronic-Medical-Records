import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentsHistoryTabComponent } from './assessments-history-tab.component';

describe('AssessmentsHistoryTabComponent', () => {
  let component: AssessmentsHistoryTabComponent;
  let fixture: ComponentFixture<AssessmentsHistoryTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssessmentsHistoryTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentsHistoryTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
