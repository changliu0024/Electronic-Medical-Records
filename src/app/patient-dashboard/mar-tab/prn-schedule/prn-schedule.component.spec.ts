import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrnScheduleComponent } from './prn-schedule.component';

describe('PrnScheduleComponent', () => {
  let component: PrnScheduleComponent;
  let fixture: ComponentFixture<PrnScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrnScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrnScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
