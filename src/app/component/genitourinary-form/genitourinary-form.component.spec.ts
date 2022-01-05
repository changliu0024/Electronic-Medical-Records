import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenitourinaryFormComponent } from './genitourinary-form.component';

describe('GenitourinaryFormComponent', () => {
  let component: GenitourinaryFormComponent;
  let fixture: ComponentFixture<GenitourinaryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenitourinaryFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenitourinaryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
