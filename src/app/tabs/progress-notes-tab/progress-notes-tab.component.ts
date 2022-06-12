import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Timestamp } from 'firebase/firestore';
import { editActionName, deleteActionName, undoDeleteActionName, progressNotesField, viewNoteActionName } from 'src/app/global';
import { UserService } from 'src/app/services/user.service';
import { HtmlDialogComponent } from 'src/app/shared/html-dialog/html-dialog.component';
import { NoteEditDialogComponent } from 'src/app/shared/note-edit-dialog/note-edit-dialog.component';
import { TabComponent } from 'src/app/shared/tab.component';
import { ProgressNote } from 'src/app/types/progress-note.type';
import { ActionName, TableAction, TableEvent } from 'src/app/types/table-action.enum';
import { TableColumn } from 'src/app/types/table-column.type';
import { Update } from 'src/app/types/update.type';

@Component({
  selector: 'app-progress-notes-tab',
  templateUrl: './progress-notes-tab.component.html',
  styleUrls: ['./progress-notes-tab.component.scss']
})
export class ProgressNotesTabComponent extends TabComponent implements OnInit {

  /**
  * Columns passed into the emr-table used to display progress notes.
  */
  columns: TableColumn[] = [
    new TableColumn("Created", "date",
      (element: ProgressNote) => {
        return this.getDateString(element.date.toDate());
      }
    ),
    new TableColumn("Title", "title",
      (element: ProgressNote) => element.title),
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
        new TableAction(viewNoteActionName, "arrow_right_alt"),
        new TableAction(editActionName, "edit"),
        new TableAction(deleteActionName, "delete", undoDeleteActionName, "undo"),
      ];
    }
    else {
      this.actions = [
        new TableAction(viewNoteActionName, "arrow_right_alt")
      ];
    }
    
    this.stopLoading();
  }

  handleActionClick(event: TableEvent) {
    const action = event.action.name;
    const note = event.data as ProgressNote

    if(action == viewNoteActionName) {
      this.viewNote(note)
    }
    else if(action == ActionName.Edit) {
      this.editNote(note);
    }
    else if(action == ActionName.Delete) {
      this.deleteNote(note)
    }

    this.updateProgressNotes();
  }

  viewNote(note: ProgressNote) {
    const dialogRef = this.dialog.open(HtmlDialogComponent, {
      data: note,
    });
  }

  addNote(note: ProgressNote) {
    this.progressNotes.push(note);
    this.updateProgressNotes();
  }

  editNote(note: ProgressNote) {
    const dialogRef = this.dialog.open(NoteEditDialogComponent, {
      data: note,
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((note: ProgressNote) => {
      if(note) {
        let indexToRemove = this.progressNotes.findIndex(n => n.id == note.id)
        this.progressNotes.splice(indexToRemove, 1, note)
        this.updateProgressNotes();
      }
    })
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
