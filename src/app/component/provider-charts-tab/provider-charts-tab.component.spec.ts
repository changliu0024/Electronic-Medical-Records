import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProviderChartsTabComponent } from './provider-charts-tab.component';

describe('ProviderChartsTabComponent', () => {
  let component: ProviderChartsTabComponent;
  let fixture: ComponentFixture<ProviderChartsTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProviderChartsTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProviderChartsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
