import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentsTabComponent } from './assessments-tab.component';

describe('AssessmentsTabComponent', () => {
  let component: AssessmentsTabComponent;
  let fixture: ComponentFixture<AssessmentsTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssessmentsTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
