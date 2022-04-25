import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmrTableComponent } from './emr-table.component';

describe('EmrTableComponent', () => {
  let component: EmrTableComponent;
  let fixture: ComponentFixture<EmrTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmrTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmrTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
