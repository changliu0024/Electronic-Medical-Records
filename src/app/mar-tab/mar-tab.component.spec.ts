import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarTabComponent } from './mar-tab.component';

describe('MarTabComponent', () => {
  let component: MarTabComponent;
  let fixture: ComponentFixture<MarTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
