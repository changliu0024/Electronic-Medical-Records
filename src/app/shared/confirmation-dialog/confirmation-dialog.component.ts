/**
 * Dialog for handling confirmation message
 */

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { EmrDialogComponent } from '../emr-dialog/emr-dialog.component';

@Component({
  selector: 'emr-confirmation-dialog',
  templateUrl: './confirmation-dialog.component.html',
  styleUrls: ['./confirmation-dialog.component.scss'],
})
export class ConfirmationDialogComponent extends EmrDialogComponent implements OnInit {
  @Input() confirmDisabled: boolean = false;
  @Output() onClose = new EventEmitter<boolean>();

  constructor() {
    super();
  }

  ngOnInit(): void {}

  closeDialog(didConfirm: boolean) {
    this.onClose.emit(didConfirm);
    super.closeDialog();
  }
}
