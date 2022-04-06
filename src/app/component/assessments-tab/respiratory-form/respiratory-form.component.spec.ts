import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RespiratoryFormComponent } from './respiratory-form.component';

describe('RespiratoryFormComponent', () => {
  let component: RespiratoryFormComponent;
  let fixture: ComponentFixture<RespiratoryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RespiratoryFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RespiratoryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
