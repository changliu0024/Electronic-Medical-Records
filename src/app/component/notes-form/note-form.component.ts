import { Component, OnInit, Output, EventEmitter, Input, Provider } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ProgressNote } from '../../types/progress-note.type';
import { Timestamp } from '@firebase/firestore';

@Component({
  selector: 'app-note-form',
  templateUrl: './note-form.component.html',
  styleUrls: ['./note-form.component.scss']
})
export class NoteFormComponent implements OnInit {

  noteForm = this.fb.group({
    title: ['', Validators.required],
    note: ['', Validators.required],
    signature: ['', Validators.required],
  });

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  @Output() newNoteEvent = new EventEmitter<ProgressNote>();

  onSubmit() {
    // We assume nothing from the providerOrders array can be truly deleted, so use
    //  array length as provider order ID
    let note = new ProgressNote(
      Timestamp.fromDate(new Date()),
      this.titleFormControl.value,
      this.noteFormControl.value,
      "doctor"
    );

    this.noteForm.reset();

    // Emit the new provider order to progress-notes-tab
    this.newNoteEvent.emit(note);
  }

  get titleFormControl(): FormControl {
    return this.noteForm.controls.title as FormControl;
  }

  get noteFormControl(): FormControl {
    return this.noteForm.controls.note as FormControl;
  }

  get signatureFormControl(): FormControl {
    return this.noteForm.controls.signature as FormControl;
  }
}
