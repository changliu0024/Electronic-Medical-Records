import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NeurologicalInfoComponent } from './neurological-info.component';

describe('NeurologicalInfoComponent', () => {
  let component: NeurologicalInfoComponent;
  let fixture: ComponentFixture<NeurologicalInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NeurologicalInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NeurologicalInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
