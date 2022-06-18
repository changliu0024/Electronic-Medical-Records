import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Timestamp } from 'firebase/firestore';
import { ProgressNote } from 'src/app/types/progress-note.type';

@Component({
  selector: 'app-html-dialog',
  templateUrl: './html-dialog.component.html',
  styleUrls: ['./html-dialog.component.scss']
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


  constructor(
    public dialogRef: MatDialogRef<HtmlDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ProgressNote) {

      this.datetime = data.dateString;
      this.title = data.title
      this.htmlString = data.content;
      this.signature = data.signature;
  }

  ngOnInit(): void {
  }

}
