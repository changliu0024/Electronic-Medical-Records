import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { mockProgressNote } from 'src/testing/mock-data/progress-notes';

import { HtmlDialogComponent } from './html-dialog.component';

describe('HtmlDialogComponent', () => {
  let component: HtmlDialogComponent;
  let fixture: ComponentFixture<HtmlDialogComponent>;
  const dynamicDialogRefStub: Partial<DynamicDialogRef> = {
    close() {},
  };
  const dynamicDialogConfigStub: Partial<DynamicDialogConfig> = {
    data: mockProgressNote,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HtmlDialogComponent],
      imports: [DividerModule, ButtonModule],
      providers: [
        { provide: DynamicDialogRef, useValue: dynamicDialogRefStub },
        { provide: DynamicDialogConfig, useValue: dynamicDialogConfigStub },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HtmlDialogComponent);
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
