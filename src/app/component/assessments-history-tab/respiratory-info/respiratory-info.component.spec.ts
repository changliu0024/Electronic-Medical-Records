import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RespiratoryInfoComponent } from './respiratory-info.component';

describe('RespiratoryInfoComponent', () => {
  let component: RespiratoryInfoComponent;
  let fixture: ComponentFixture<RespiratoryInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RespiratoryInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RespiratoryInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
