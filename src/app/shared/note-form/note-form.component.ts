import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, Validators } from '@angular/forms';
import { ProgressNote } from '../../types/progress-note.type';
import { Timestamp } from '@firebase/firestore';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { DATETIME_INPUT_CONFIG } from 'src/app/global';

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

  constructor(private fb: UntypedFormBuilder) {}

  ngOnInit(): void { }

  /**
   * Used to emit new note objects up to the parent component.
   */
  @Output() newNoteEvent = new EventEmitter<ProgressNote>();

  /**
   * If the form is specified to be prefilled (for example, when a note is being edited), 
   * set all values in the form to match those of the provided ProgressNote.
   * ngOnInit must be used to set the form; otherwise, the form's value will be set before
   * the Note object is passed to the NoteForm component.
   */
  prefillForm() {
    // For pre-filling form in OrderEditDialogComponent
    if(this.isPrefilled && this.note) {
      const date = this.note.simDateCreated.toDate()
      .toLocaleDateString("en-CA", DATETIME_INPUT_CONFIG)      // "Saturday, 2022-02-26, 19:23"       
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

  /**
   * Retrieves and formats data from the form to put into a ProgressNote object.
   * 
   * @returns A new ProgressNote with values taken from the form.
   */
  getNoteFromForm(): ProgressNote {
    let id = '' + Date.now();
    const title = this.titleFormControl.value.trim();
    const simDateCreated = Timestamp.fromDate(new Date(this.dateFormControl.value));
    const signature = this.signatureFormControl.value.trim();
    let dateCreated = Timestamp.now();

    if(this.isPrefilled && this.note) {
      id = this.note.id;
      dateCreated = this.note?.dateCreated;
    }

    return new ProgressNote(
      id,
      simDateCreated,
      title,
      this.noteFormControl.value,
      signature,
      dateCreated
    )
  }

  /**
   * Creates a new ProgressNote from the form and emits the instance to the parent.
   */
  onSubmit() {
    // We assume nothing from the providerOrders array can be truly deleted, so use
    //  array length as provider order ID
    let note = this.getNoteFromForm();

    this.noteForm.reset();

    // Emit the new provider order to progress-notes-tab
    this.newNoteEvent.emit(note);
  }

  get isPrefilled() {
    return this.note != null;
  }

  get titleFormControl(): UntypedFormControl {
    return this.noteForm.controls.title as UntypedFormControl;
  }

  get noteFormControl(): UntypedFormControl {
    return this.noteForm.controls.note as UntypedFormControl;
  }

  get dateFormControl(): UntypedFormControl {
    return this.noteForm.controls.date as UntypedFormControl;
  }

  get signatureFormControl(): UntypedFormControl {
    return this.noteForm.controls.signature as UntypedFormControl;
  }
}
