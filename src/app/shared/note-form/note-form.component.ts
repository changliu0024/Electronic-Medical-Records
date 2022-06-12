import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ProgressNote } from '../../types/progress-note.type';
import { Timestamp } from '@firebase/firestore';
import { AngularEditorConfig } from '@kolkov/angular-editor';

@Component({
  selector: 'app-note-form',
  templateUrl: './note-form.component.html',
  styleUrls: ['./note-form.component.scss']
})
export class NoteFormComponent implements OnInit {

  noteForm = this.fb.group({
    title: ['', Validators.required],
    note: ['', Validators.required],
    date: ['', Validators.required],
    signature: ['', Validators.required],
  });

  /**
   * Configuration for the AngularEditor.
   * 
   * @see https://github.com/kolkov/angular-editor
   */
  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    sanitize: true,
    height: 'auto',
    minHeight: '100',
    maxHeight: 'auto',
    width: 'auto',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: true,
    showToolbar: true,
    placeholder: 'Enter note here',
    defaultParagraphSeparator: 'p',
    defaultFontName: '',
    defaultFontSize: '',
    fonts: [
      {class: 'arial', name: 'Arial'},
      {class: 'times-new-roman', name: 'Times New Roman'},
      {class: 'calibri', name: 'Calibri'},
      {class: 'comic-sans-ms', name: 'Comic Sans MS'}
    ],
    customClasses: [
      {
        name: 'redText',
        class: 'redText',
        tag: 'h1'
      },
    ],
    uploadUrl: 'v1/image',
    // upload: (file: File) => { cons }
    uploadWithCredentials: false,
    toolbarPosition: 'top',
    toolbarHiddenButtons: [
      ['justifyLeft', 'justifyCenter', 'justifyRight', 'justifyFull', 'fontName'],
      ['backgroundColor', 'customClasses', 'insertImage', 'insertVideo', 'toggleEditorMode']
    ]
  };

  @Input() note?: ProgressNote;

  constructor(private fb: FormBuilder) { 
    // For pre-filling form in OrderEditDialogComponent
    if(this.note) {
      let date = this.note.date.toDate().toLocaleDateString("en-CA", {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        weekday:"long",
        hour: '2-digit', 
        hour12: false, 
        minute:'2-digit'})      // "Saturday, 2022-02-26, 19:23"       
      .split(", ")              // ["Saturday", "2022-02-26", "19:23"]
      .slice(1)                 // ["2022-02-26", "19:23"]
      .join("T");               // "2022-02-26T19:23"

      this.noteForm.setValue({
        title: this.note.title,
        note: this.note.content,
        date: date,
        signature: this.note.signature
      })
    }
  }

  ngOnInit(): void {
  }

  @Output() newNoteEvent = new EventEmitter<ProgressNote>();

  getNoteFromForm(): ProgressNote {
    return new ProgressNote(
      '' + Date.now(),
      Timestamp.fromDate(new Date()),
      this.titleFormControl.value,
      this.noteFormControl.value,
      "doctor"
    )
  }

  onSubmit() {
    // We assume nothing from the providerOrders array can be truly deleted, so use
    //  array length as provider order ID
    let note = this.getNoteFromForm();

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

  get dateFormControl(): FormControl {
    return this.noteForm.controls.date as FormControl;
  }

  get signatureFormControl(): FormControl {
    return this.noteForm.controls.signature as FormControl;
  }
}
