import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentInputComponent } from './assessment-input.component';

describe('AssessmentInputComponent', () => {
  let component: AssessmentInputComponent;
  let fixture: ComponentFixture<AssessmentInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssessmentInputComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
