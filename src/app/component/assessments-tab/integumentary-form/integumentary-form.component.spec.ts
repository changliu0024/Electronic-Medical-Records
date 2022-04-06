import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntegumentaryFormComponent } from './integumentary-form.component';

describe('IntegumentaryFormComponent', () => {
  let component: IntegumentaryFormComponent;
  let fixture: ComponentFixture<IntegumentaryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IntegumentaryFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IntegumentaryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
