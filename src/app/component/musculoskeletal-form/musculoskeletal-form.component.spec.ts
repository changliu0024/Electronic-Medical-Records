import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MusculoskeletalFormComponent } from './musculoskeletal-form.component';

describe('MusculoskeletalFormComponent', () => {
  let component: MusculoskeletalFormComponent;
  let fixture: ComponentFixture<MusculoskeletalFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MusculoskeletalFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MusculoskeletalFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
