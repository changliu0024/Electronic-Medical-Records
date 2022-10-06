import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckboxModule } from 'primeng/checkbox';

import { EmrCheckboxGroupComponent } from './emr-checkbox-group.component';

describe('EmrCheckboxGroupComponent', () => {
  let component: EmrCheckboxGroupComponent;
  let fixture: ComponentFixture<EmrCheckboxGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmrCheckboxGroupComponent],
      imports: [CheckboxModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmrCheckboxGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
