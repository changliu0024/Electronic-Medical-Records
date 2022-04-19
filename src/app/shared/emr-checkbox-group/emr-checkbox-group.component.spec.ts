import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmrCheckboxGroupComponent } from './emr-checkbox-group.component';

describe('EmrCheckboxGroupComponent', () => {
  let component: EmrCheckboxGroupComponent;
  let fixture: ComponentFixture<EmrCheckboxGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmrCheckboxGroupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmrCheckboxGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
