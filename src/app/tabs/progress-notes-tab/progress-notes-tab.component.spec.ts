import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressNotesTabComponent } from './progress-notes-tab.component';

describe('ProgressNotesTabComponent', () => {
  let component: ProgressNotesTabComponent;
  let fixture: ComponentFixture<ProgressNotesTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgressNotesTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgressNotesTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
