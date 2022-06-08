import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntegumentaryInfoComponent } from './integumentary-info.component';

describe('IntegumentaryInfoComponent', () => {
  let component: IntegumentaryInfoComponent;
  let fixture: ComponentFixture<IntegumentaryInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IntegumentaryInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IntegumentaryInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
