import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FileUpload } from 'primeng/fileupload';
import { EmrDialogComponent } from '../emr-dialog/emr-dialog.component';

@Component({
  selector: 'emr-file-upload-dialog',
  templateUrl: './file-upload-dialog.component.html',
  styleUrls: ['../emr-dialog/emr-dialog.component.scss', './file-upload-dialog.component.scss'],
})
export class FileUploadDialogComponent extends EmrDialogComponent implements OnInit {
  file?: Blob;
  @Output() dialogClose = new EventEmitter<Blob>();
  @ViewChild('fileUploader') fileUploader?: FileUpload;

  constructor() {
    super();
  }

  closeDialog(): void {
    this.fileUploader?.clear();
    super.closeDialog();
  }

  /**
   * Get the file selected as a File object, and store the object.
   *
   * @param event Object passed from p-fileUpload containing file information.
   */
  onFileChange(event: any) {
    let files = event.currentFiles as File[];
    if (files && files.length > 0) {
      this.file = files[0];
    } else {
      this.file = undefined;
    }
  }

  onUpload() {
    if (this.fileUploader) {
      const files = this.fileUploader.files;
      if (files.length > 0) {
        this.file = files[0];
      }
    }
    this.dialogClose.emit(this.file);
    this.displayChange.emit(false);
  }

  get didUploadFile(): boolean {
    return (
      this.fileUploader != undefined &&
      this.fileUploader.files &&
      this.fileUploader.files.length > 0
    );
  }
}
