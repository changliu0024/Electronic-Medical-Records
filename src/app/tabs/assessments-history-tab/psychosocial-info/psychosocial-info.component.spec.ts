import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PsychosocialInfoComponent } from './psychosocial-info.component';

describe('PsychosocialInfoComponent', () => {
  let component: PsychosocialInfoComponent;
  let fixture: ComponentFixture<PsychosocialInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PsychosocialInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PsychosocialInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
