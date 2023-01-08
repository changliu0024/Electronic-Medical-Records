import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentInfoComponent } from './assessment-info.component';

describe('AssessmentInfoComponent', () => {
  let component: AssessmentInfoComponent<any>;
  let fixture: ComponentFixture<AssessmentInfoComponent<any>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssessmentInfoComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
