import { Component, OnInit, Output, EventEmitter, Input, Provider } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ProgressNotes } from '../../types/progress-notes.type';
import { Timestamp } from '@firebase/firestore';

@Component({
  selector: 'app-note-form',
  templateUrl: './note-form.component.html',
  styleUrls: ['./note-form.component.scss']
})
export class NoteFormComponent implements OnInit {

  progressNoteForm = this.fb.group({
    note: ['', Validators.required],
    signature: ['', Validators.required]
  });

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  @Output() newNoteEvent = new EventEmitter<ProgressNotes>();

  addNewNote() {
    // We assume nothing from the providerOrders array can be truly deleted, so use
    //  array length as provider order ID
    let newNote = new ProgressNotes(
      Timestamp.fromDate(new Date()), 
      this.noteFormControl.value,
      this.signatureFormControl.value,
      false);

    this.progressNoteForm.reset();

    // Emit the new provider order to provider-charts-tab, which calls addOrder(newOrder)
    this.newNoteEvent.emit(newNote);
  }

  get noteFormControl(): FormControl {
    return this.progressNoteForm.controls.note as FormControl;
  }

  get signatureFormControl(): FormControl {
    return this.progressNoteForm.controls.signature as FormControl;
  }

}
