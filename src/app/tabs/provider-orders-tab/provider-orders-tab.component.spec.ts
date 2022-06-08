import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProviderOrdersTabComponent } from './provider-orders-tab.component';

describe('ProviderOrdersTabComponent', () => {
  let component: ProviderOrdersTabComponent;
  let fixture: ComponentFixture<ProviderOrdersTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProviderOrdersTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProviderOrdersTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
