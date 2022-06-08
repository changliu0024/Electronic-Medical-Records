import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MusculoskeletalInfoComponent } from './musculoskeletal-info.component';

describe('MusculoskeletalInfoComponent', () => {
  let component: MusculoskeletalInfoComponent;
  let fixture: ComponentFixture<MusculoskeletalInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MusculoskeletalInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MusculoskeletalInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
