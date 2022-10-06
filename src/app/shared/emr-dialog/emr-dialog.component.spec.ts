import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmrDialogComponent } from './emr-dialog.component';

describe('EmrDialogComponent', () => {
  let component: EmrDialogComponent;
  let fixture: ComponentFixture<EmrDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmrDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EmrDialogComponent);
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
