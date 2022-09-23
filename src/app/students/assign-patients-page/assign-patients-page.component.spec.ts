import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignPatientsPageComponent } from './assign-patients-page.component';

describe('AssignPatientsPageComponent', () => {
  let component: AssignPatientsPageComponent;
  let fixture: ComponentFixture<AssignPatientsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssignPatientsPageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignPatientsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
