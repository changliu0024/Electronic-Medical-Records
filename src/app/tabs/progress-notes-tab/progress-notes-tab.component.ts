import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Timestamp } from 'firebase/firestore';
import { editActionName, deleteActionName, undoDeleteActionName, progressNotesField } from 'src/app/global';
import { UserService } from 'src/app/services/user.service';
import { TabComponent } from 'src/app/shared/tab.component';
import { ProgressNote } from 'src/app/types/progress-note.type';
import { ActionName, TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { TableColumn } from 'src/app/types/table-column.type';
import { Update } from 'src/app/types/update.type';
import { AngularEditorConfig } from '@kolkov/angular-editor';

@Component({
  selector: 'app-progress-notes-tab',
  templateUrl: './progress-notes-tab.component.html',
  styleUrls: ['./progress-notes-tab.component.scss']
})
export class ProgressNotesTabComponent extends TabComponent implements OnInit {

  htmlContent: FormControl = new FormControl('');

  editorConfig: AngularEditorConfig = {
    editable: true,
      spellcheck: true,
      height: 'auto',
      minHeight: '0',
      maxHeight: 'auto',
      width: 'auto',
      minWidth: '0',
      translate: 'yes',
      enableToolbar: true,
      showToolbar: true,
      placeholder: 'Enter text here...',
      defaultParagraphSeparator: '',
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
    sanitize: true,
    toolbarPosition: 'top',
    toolbarHiddenButtons: [
      ['bold', 'italic'],
      ['fontSize']
    ]
};

  /**
  * Columns passed into the emr-table used to display progress notes.
  */
  columns: TableColumn[] = [
    new TableColumn("Created", "date",
      (element: ProgressNote) => {
        return this.getDateString(element.date.toDate());
      }
    ),
    new TableColumn("Notes", "notes",
      (element: ProgressNote) => element.notes),
    new TableColumn("Signature", "signature",
      (element: ProgressNote) => element.signature)
  ];
  
  /**
   * List of actions to display in the emr-table.
   */
  actions: TableAction[] = [];

  @Input() progressNotes: ProgressNote[] = [];

  constructor(private userService: UserService, public dialog: MatDialog) { 
    super();
   }

  ngOnInit(): void {
  }

  ngOnChanges(): void {
    // EMR table only has actions if user is admin
    if (this.userService.isCurrentUserAdmin) {
      this.actions = [
        new TableAction(editActionName, "edit"),
        new TableAction(deleteActionName, "delete", undoDeleteActionName, "undo"),
      ]
    }
    else {
      this.actions = []
    }
    
    this.stopLoading();
  }

  handleActionClick(event: TableEvent) {
    if(event.action.name == ActionName.Edit) {
      this.editNote(event.data as ProgressNote);
    }
    else if(event.action.name == ActionName.Delete) {
      this.deleteNote(event.data as ProgressNote)
    }

    this.updateProgressNotes();
  }

  addNote(note: ProgressNote) {
    this.progressNotes.push(note);
    this.updateProgressNotes();
  }

  editNote(note: ProgressNote) {
    console.log("helo")
    // const dialogRef = this.dialog.open(OrderEditDialog, {
    //   data: order,
    //   disableClose: true,
    // });

    // dialogRef.afterClosed().subscribe((newOrder: ProviderOrder) => {
    //   if(newOrder) {
    //     let indexToRemove = this.providerOrders.findIndex(o => o.id == order.id)
    //     this.providerOrders.splice(indexToRemove, 1, newOrder)
    //     this.updateProviderOrders();
    //   }
    // })
  }

  deleteNote(note: ProgressNote) {
    this.progressNotes = this.progressNotes.filter((n) => {
      return n != note
    })
  }

  updateProgressNotes(): void {
    // Merge progressNotes array with empty array - this triggers the
    //  ngOnChanges() in the emr-table component, since pushing to an
    //  array is not seen as a change by onChanges()
    this.progressNotes = ([] as any[]).concat(this.progressNotes);
    super.updatePatient(progressNotesField, this.progressNotes);
  }

  updatePatient(field: string, data: any[]): void {
    // Create new update object
    let update = new Update(field, data);

    // Reformat update to JSON
    update = JSON.parse(JSON.stringify(update))

    // Reformat datestrings in data to Timestamp
    update.data.forEach((obj: any) => {
      obj.dateCreated = Timestamp.fromMillis(obj.dateCreated.seconds * 1000)
      obj.startDate = Timestamp.fromMillis(obj.startDate.seconds * 1000);
      obj.endDate = Timestamp.fromMillis(obj.endDate.seconds * 1000);
    });

    this.updatePatientEvent.emit(update);
  }

  get isAdmin() {
    return this.userService.isCurrentUserAdmin;
  }

}
