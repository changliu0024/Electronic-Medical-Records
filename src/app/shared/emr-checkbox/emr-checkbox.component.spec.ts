import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckboxModule } from 'primeng/checkbox';

import { EmrCheckboxComponent } from './emr-checkbox.component';

describe('EmrCheckboxComponent', () => {
  let component: EmrCheckboxComponent;
  let fixture: ComponentFixture<EmrCheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmrCheckboxComponent],
      imports: [CheckboxModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmrCheckboxComponent);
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
