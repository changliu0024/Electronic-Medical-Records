import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NeurologicalFormComponent } from './neurological-form.component';

describe('NeurologicalFormComponent', () => {
  let component: NeurologicalFormComponent;
  let fixture: ComponentFixture<NeurologicalFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NeurologicalFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NeurologicalFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
