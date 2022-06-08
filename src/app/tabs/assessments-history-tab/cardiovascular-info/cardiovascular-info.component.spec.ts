import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardiovascularInfoComponent } from './cardiovascular-info.component';

describe('CardiovascularInfoComponent', () => {
  let component: CardiovascularInfoComponent;
  let fixture: ComponentFixture<CardiovascularInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardiovascularInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardiovascularInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
