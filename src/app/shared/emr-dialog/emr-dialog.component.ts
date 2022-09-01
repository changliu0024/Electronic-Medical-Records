import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

/**
 * A generic dialog component that acts as a baseline for other dialogs components.
 */
@Component({
  selector: 'emr-dialog',
  templateUrl: './emr-dialog.component.html',
  styleUrls: ['./emr-dialog.component.scss'],
})
export class EmrDialogComponent implements OnInit {
  /**
   * The title to display in the dialog's header.
   */
  @Input() title: string = '';

  /**
   * Whether the dialog should be displayed or not.
   */
  @Input() display!: boolean;

  /**
   * Emits to close the dialog.
   */
  @Output() displayChange = new EventEmitter<boolean>();

  // Common presets for all dialogs that extend this one.
  isModal: boolean = true;
  isDraggable: boolean = false;
  isResizable: boolean = false;

  constructor() {}

  ngOnInit(): void {}

  /**
   * This function should be overridden by derived classes. It
   * tells the parent to close the dialog and emit a value
   * back to it.
   *
   * @param valToReturn The value that is emitted back to the parent component.
   */
  closeDialog(valToReturn?: any) {
    this.displayChange.emit(false);
  }
}
