import { Component, Inject, Input, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface FileUploadDialogData {
  title: string;
  fileResult: string;
}

@Component({
  selector: 'app-file-upload-dialog',
  templateUrl: './file-upload-dialog.component.html',
  styleUrls: ['./file-upload-dialog.component.scss']
})
export class FileUploadDialogComponent implements OnInit {

  file: Blob | null = null;
  fileName: string = "No file selected.";
  lastModifiedDate: string = "N/A";
  lastModifiedTime: string = "";
  fileSize: number = 0;
  fileSelected: boolean = false;
  constructor(
    public dialogRef: MatDialogRef<FileUploadDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: FileUploadDialogData
  ) { }

  ngOnInit(): void {
  }

  /**
   * Reads imported file and convert it into string with an appropriate format
   * 
   * @param event 
   */
  onFileChange(event: any) {
    this.file = event.target.files[0];
    this.fileName = event.target.files[0].name;
    this.lastModifiedDate = event.target.files[0].lastModifiedDate.toDateString();
    this.lastModifiedTime = event.target.files[0].lastModifiedDate.toTimeString().substring(0, 8)
    this.fileSize = Math.round(event.target.files[0].size / 1000)

    if (this.file) {
      let fileReader = new FileReader();
      fileReader.onload = (e) => {
        this.data.fileResult = e.target?.result as string;
        this.fileSelected = this.file ? true : false;
      }
      fileReader.readAsText(this.file);
    }
  }
}
