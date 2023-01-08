import { AfterViewInit, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { RichTextFormComponent } from 'src/app/patients/dashboard-page/provider-charts-tab/rich-text-form/rich-text-form.component';
import { Note } from 'src/app/shared/models/note.model';

export interface NoteDialogData {
  type: 'create' | 'edit';
  note: Note;
}

@Component({
  selector: 'app-note-dialog',
  templateUrl: './note-dialog.component.html',
  styleUrls: ['./note-dialog.component.scss'],
})
export class NoteDialogComponent implements OnInit, AfterViewInit {
  @ViewChild('noteForm') progressNoteForm!: RichTextFormComponent;

  data: NoteDialogData;

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private cdRef: ChangeDetectorRef
  ) {
    this.data = config.data;
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.cdRef.detectChanges();
  }

  closeDialog(): void {
    this.ref.close();
  }

  /**
   *  Submit the form and send the form's data to the patient component
   */
  onSubmit() {
    const note = this.progressNoteForm.getNoteFromForm();
    this.ref.close(note);
  }

  get btnLabel() {
    return this.data.type === 'create' ? 'Create' : 'Update';
  }

  get isFormValid() {
    if (this.progressNoteForm !== undefined && this.progressNoteForm !== null) {
      return this.progressNoteForm.form.valid;
    }
    return false;
  }
}
