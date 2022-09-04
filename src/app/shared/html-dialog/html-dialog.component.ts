import { Component, OnInit } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { ProgressNote } from '../models/progress-note.model';

@Component({
  selector: 'app-html-dialog',
  templateUrl: './html-dialog.component.html',
  styleUrls: ['./html-dialog.component.scss'],
})
export class HtmlDialogComponent implements OnInit {
  /**
   * The date and time the note was created.
   */
  datetime: string;

  /**
   * The string containing the HTML content to render in the dialog.
   */
  htmlString: string;

  /**
   * The signature of the provider that signed the note.
   */
  signature: string;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig) {
    const note = config.data as ProgressNote;
    this.datetime = note.datetimeString;
    this.htmlString = note.content;
    this.signature = note.signature;
  }

  ngOnInit(): void {}

  closeDialog() {
    this.ref.close();
  }
}
