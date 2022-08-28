import { Component, Input, OnInit } from '@angular/core';
import { PROGRESS_NOTES_FIELD } from 'src/app/global';
import { HtmlDialogComponent } from 'src/app/shared/html-dialog/html-dialog.component';
import { NoteEditDialogComponent } from 'src/app/tabs/progress-notes-tab/note-edit-dialog/note-edit-dialog.component';
import { PatientDashboardTabComponent } from 'src/app/pages/patient-dashboard/tab.component';
import { ProgressNote } from 'src/app/types/progress-note.type';
import { Update } from 'src/app/types/update.type';
import { AuthService } from 'src/app/services/auth.service';
import { DialogService } from 'primeng/dynamicdialog';
import { PatientDashboardStore } from 'src/app/pages/patient-dashboard/state/patient-dashboard.store';

@Component({
  selector: 'app-progress-notes-tab',
  templateUrl: './progress-notes-tab.component.html',
  styleUrls: ['./progress-notes-tab.component.scss'],
  providers: [DialogService],
})
export class ProgressNotesTabComponent extends PatientDashboardTabComponent implements OnInit {
  /**
   * Columns passed into the table used to display progress notes.
   */
  menuItems = [
    {
      icon: 'pi pi-pencil',
      command: () => {
        console.log('edit');
      },
    },
    {
      icon: 'pi pi-trash',
      command: () => {
        console.log('delete');
      },
    },
    {
      icon: 'pi pi-right-arrow',
      command: () => {
        console.log('view');
      },
    },
  ];

  @Input() progressNotes: ProgressNote[] = [];

  constructor(
    private patientStore: PatientDashboardStore,
    private authService: AuthService,
    public dialogService: DialogService
  ) {
    super(patientStore);
  }

  ngOnInit(): void {
    this.stopLoading();
  }

  viewNote(note: ProgressNote) {
    const dialogRef = this.dialogService.open(HtmlDialogComponent, {
      header: note.title,
      data: note,
      width: '50%',
    });
  }

  addNote(note: ProgressNote) {
    this.progressNotes.push(note);
    this.updateProgressNotes();
  }

  editNote(note: ProgressNote) {
    const dialogRef = this.dialogService.open(NoteEditDialogComponent, {
      header: 'Edit Note',
      data: note,
    });

    dialogRef.onClose.subscribe((note: ProgressNote) => {
      if (note) {
        let indexToRemove = this.progressNotes.findIndex((n) => n.id == note.id);
        this.progressNotes.splice(indexToRemove, 1, note);
        this.updateProgressNotes();
      }
    });
  }

  deleteNote(id: string) {
    this.progressNotes = this.progressNotes.filter((note) => {
      return note.id !== id;
    });
    this.updateProgressNotes();
  }

  updateProgressNotes(): void {
    // Merge progressNotes array with empty array - this triggers the
    //  change event in the p-table component, since changing the array
    //  itself is not seen as a change.
    this.progressNotes = ([] as any[]).concat(this.progressNotes);
    this.updatePatient();
  }

  updatePatient(): void {
    // Prepare data for Firestore
    const data = this.progressNotes.map((note: ProgressNote) => {
      return note.toFirebase();
    });
    let update = new Update(PROGRESS_NOTES_FIELD, data);

    this.updatePatientEvent.emit(update);
  }

  get isAdmin() {
    return this.authService.isCurrentUserAdmin;
  }
}
