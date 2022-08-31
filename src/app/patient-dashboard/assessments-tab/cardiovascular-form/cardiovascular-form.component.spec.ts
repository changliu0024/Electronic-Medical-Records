import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardiovascularFormComponent } from './cardiovascular-form.component';

describe('CardiovascularFormComponent', () => {
  let component: CardiovascularFormComponent;
  let fixture: ComponentFixture<CardiovascularFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardiovascularFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardiovascularFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
