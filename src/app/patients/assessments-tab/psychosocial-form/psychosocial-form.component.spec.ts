import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PsychosocialFormComponent } from './psychosocial-form.component';

describe('PsychosocialFormComponent', () => {
  let component: PsychosocialFormComponent;
  let fixture: ComponentFixture<PsychosocialFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PsychosocialFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PsychosocialFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
