import { Component, OnInit, ViewChild } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { NoteFormComponent } from 'src/app/patient-dashboard/progress-notes-tab/note-form/note-form.component';
import { ProgressNote } from 'src/app/shared/models/progress-note.model';

@Component({
  selector: 'app-note-edit-dialog',
  templateUrl: './note-edit-dialog.component.html',
  styleUrls: ['./note-edit-dialog.component.scss'],
})
export class NoteEditDialogComponent implements OnInit {
  @ViewChild('noteForm') progressNoteForm!: NoteFormComponent;

  note!: ProgressNote;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) {
    this.note = config.data;
  }

  ngOnInit(): void {}

  closeDialog(): void {
    this.ref.close();
  }

  /**
   *  Submit the order form and send the order data to the patient component
   */
  onSubmit() {
    this.note = this.progressNoteForm.getNoteFromForm();
    this.ref.close(this.note);
  }
}
