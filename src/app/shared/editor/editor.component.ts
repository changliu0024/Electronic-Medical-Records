import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { AngularEditorConfig } from '@kolkov/angular-editor';

@Component({
  selector: 'app-editor',
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.scss']
})
export class EditorComponent implements OnInit {

  @Input() control: FormControl = new FormControl('');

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
      name: 'quote',
      class: 'quote',
    },
    {
      name: 'redText',
      class: 'redText'
    },
    {
      name: 'titleText',
      class: 'titleText',
      tag: 'h1',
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

  constructor() { }

  ngOnInit(): void {
  }

}
