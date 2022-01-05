import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GastrointestinalFormComponent } from './gastrointestinal-form.component';

describe('GastrointestinalFormComponent', () => {
  let component: GastrointestinalFormComponent;
  let fixture: ComponentFixture<GastrointestinalFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GastrointestinalFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GastrointestinalFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
