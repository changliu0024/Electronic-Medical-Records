import { ComponentFixture, TestBed } from '@angular/core/testing';

import { hasWNLComponent } from './emr-input-original.component';

describe('hasWNLComponent', () => {
  let component: hasWNLComponent;
  let fixture: ComponentFixture<hasWNLComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [hasWNLComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(hasWNLComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
