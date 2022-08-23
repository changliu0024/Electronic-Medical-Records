import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'emr-dialog',
  templateUrl: './emr-dialog.component.html',
  styleUrls: ['./emr-dialog.component.scss'],
})
export class EmrDialogComponent implements OnInit {
  @Input() title: string = '';
  @Input() display!: boolean;
  @Output() displayChange = new EventEmitter<boolean>();

  isModal: boolean = true;
  isDraggable: boolean = false;
  isResizable: boolean = false;

  constructor() {}

  ngOnInit(): void {}

  closeDialog(valToReturn?: any) {
    this.displayChange.emit(false);
  }
}
