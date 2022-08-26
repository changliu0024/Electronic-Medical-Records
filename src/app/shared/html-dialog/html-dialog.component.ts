import { Component, OnInit } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-html-dialog',
  templateUrl: './html-dialog.component.html',
  styleUrls: ['./html-dialog.component.scss'],
})
export class HtmlDialogComponent implements OnInit {
  /**
   * Title to display at the top of the dialog box.
   */
  title: string;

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
    this.datetime = config.data.dateString;
    this.title = config.data.title;
    this.htmlString = config.data.content;
    this.signature = config.data.signature;
  }

  ngOnInit(): void {}

  closeDialog() {
    this.ref.close();
  }
}
