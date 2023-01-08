import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RichTextFormComponent } from './rich-text-form.component';

describe('NotesFormComponent', () => {
  let component: RichTextFormComponent;
  let fixture: ComponentFixture<RichTextFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RichTextFormComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RichTextFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
