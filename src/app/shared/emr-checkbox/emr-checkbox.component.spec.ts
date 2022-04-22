import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmrCheckboxComponent } from './emr-checkbox.component';

describe('EmrCheckboxComponent', () => {
  let component: EmrCheckboxComponent;
  let fixture: ComponentFixture<EmrCheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmrCheckboxComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmrCheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
