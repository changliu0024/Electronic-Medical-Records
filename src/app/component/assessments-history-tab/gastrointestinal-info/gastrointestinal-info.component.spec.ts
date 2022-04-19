import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GastrointestinalInfoComponent } from './gastrointestinal-info.component';

describe('GastrointestinalInfoComponent', () => {
  let component: GastrointestinalInfoComponent;
  let fixture: ComponentFixture<GastrointestinalInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GastrointestinalInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GastrointestinalInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
