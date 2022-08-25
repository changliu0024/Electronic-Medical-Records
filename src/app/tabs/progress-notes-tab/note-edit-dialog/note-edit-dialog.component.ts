import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NoteFormComponent } from 'src/app/tabs/progress-notes-tab/note-form/note-form.component';
import { ProgressNote } from 'src/app/types/progress-note.type';

@Component({
  selector: 'app-note-edit-dialog',
  templateUrl: './note-edit-dialog.component.html',
  styleUrls: ['./note-edit-dialog.component.scss'],
})
export class NoteEditDialogComponent implements OnInit {
  title = 'Update Note';

  @ViewChild('noteForm') progressNoteForm!: NoteFormComponent;

  constructor(
    public dialogRef: MatDialogRef<NoteEditDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public note: ProgressNote
  ) {}

  ngOnInit(): void {}

  /**
   *  Submit the order form and send the order data to the patient component
   */
  onSubmit() {
    this.note = this.progressNoteForm.getNoteFromForm();
    this.dialogRef.close(this.note);
  }
}
