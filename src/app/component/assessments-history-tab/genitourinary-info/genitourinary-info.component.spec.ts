import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenitourinaryInfoComponent } from './genitourinary-info.component';

describe('GenitourinaryInfoComponent', () => {
  let component: GenitourinaryInfoComponent;
  let fixture: ComponentFixture<GenitourinaryInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenitourinaryInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenitourinaryInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
