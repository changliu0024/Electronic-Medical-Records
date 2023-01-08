import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NursingOrdersTabComponent } from './nursing-orders-tab.component';

describe('GeneralCareTabComponent', () => {
  let component: NursingOrdersTabComponent;
  let fixture: ComponentFixture<NursingOrdersTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NursingOrdersTabComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NursingOrdersTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
