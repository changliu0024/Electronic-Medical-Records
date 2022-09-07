import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministrationScheduleComponent } from './administration-schedule.component';

describe('AdministrationScheduleComponent', () => {
  let component: AdministrationScheduleComponent;
  let fixture: ComponentFixture<AdministrationScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdministrationScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdministrationScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
