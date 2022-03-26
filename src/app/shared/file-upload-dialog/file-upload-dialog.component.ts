import { Component, Inject, Input, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DxCheckBoxModule, DxFileUploaderModule, DxSelectBoxModule } from 'devextreme-angular';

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
  fileSelected: boolean = false;
  value: any[] = [];
  constructor(
    public dialogRef: MatDialogRef<FileUploadDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: FileUploadDialogData
  ) { }

  ngOnInit(): void {
  }

  // commented out Zach's code (changed name of function)
  onFileChange(event: any) {
    this.file = event.target.files[0];

    if (this.file) {
      let fileReader = new FileReader();
      fileReader.onload = (e) => {
        this.data.fileResult = e.target?.result as string;
        this.fileSelected = this.file ? true : false;
      }
      fileReader.readAsText(this.file);
    }
  }

  // --- changed name of Zach's function ---
  // onUploaded(event: any) {
  //   this.file = event.target.files[0];

  //   if (this.file) {
  //     let fileReader = new FileReader();
  //     fileReader.onload = (e) => {
  //       this.data.fileResult = e.target?.result as string;
  //       this.fileSelected = this.file ? true : false;
  //     }
  //     fileReader.readAsText(this.file);
  //   }
  // }
}
