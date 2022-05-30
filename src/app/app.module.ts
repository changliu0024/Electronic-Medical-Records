import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { NgxEchartsModule } from 'ngx-echarts';
import { MatSelectModule } from '@angular/material/select';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import {MatDialogModule} from '@angular/material/dialog';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import {MatDividerModule} from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainNavComponent } from './main-nav/main-nav.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginComponent } from './pages/login/login.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { PatientDashboardComponent } from './pages/patient-dashboard/patient-dashboard.component';
import { EmrTableComponent } from './shared/emr-table/emr-table.component';
import { ProviderChartsTabComponent } from './component/provider-charts-tab/provider-charts-tab.component';
import { OrderFormComponent } from './component/order-form/order-form.component';
import { saveAs } from 'file-saver';

// DevExtreme: Scheduler
import { DxFileUploaderModule, DxSchedulerModule } from 'devextreme-angular'; 

// Auth service
import { AuthService } from './services/auth.service';

// Import canActivate guards
import { AuthGuard } from './guards/auth.guard';
import { LoginGuard } from './guards/login.guard';
import { AdminGuard } from './guards/admin.guard';

// Firebase
import { AngularFireModule, FirebaseApp } from "@angular/fire/compat";
import { AngularFireAuthModule } from "@angular/fire/compat/auth";
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { initializeApp } from "firebase/app";
import { PatientService } from './services/patient.service';
import { PatientListComponent } from './pages/patient-list/patient-list.component';
import { CreatePatientComponent } from './pages/create-patient/create-patient.component';
import { MarTabComponent } from './component/mar-tab/mar-tab.component';
import { VitalsTabComponent } from './component/vitals-tab/vitals-tab.component';
import { PageComponent } from './shared/page.component';
import { TabComponent } from './shared/tab.component';
import { VitalsFormComponent } from './component/vitals-form/vitals-form.component';
import { VitalsChartComponent } from './component/vitals-chart/vitals-chart.component';
import { NoteFormComponent } from './component/notes-form/note-form.component';
import { AssessmentsTabComponent } from './component/assessments-tab/assessments-tab.component';
import { ExpansionPanelComponent } from './component/expansion-panel/expansion-panel.component';
import { GenitourinaryFormComponent } from './component/assessments-tab/genitourinary-form/genitourinary-form.component';
import { MusculoskeletalFormComponent } from './component/assessments-tab/musculoskeletal-form/musculoskeletal-form.component';
import { GastrointestinalFormComponent } from './component/assessments-tab/gastrointestinal-form/gastrointestinal-form.component';
import { RespiratoryFormComponent } from './component/assessments-tab/respiratory-form/respiratory-form.component';
import { MedicationListComponent } from './pages/medication-list/medication-list.component';
import { MedicationService } from './services/medication.service';
import { MedDialogComponent } from './shared/med-dialog/med-dialog.component';
import { UniqueEntryValidatorDirective } from './directives/unique-entry.directive';
// Drag and Drop
import {DragDropModule} from '@angular/cdk/drag-drop';
import { PatientListDialogComponent } from './component/patient-list-dialog/patient-list-dialog.component';
import { FileUploadDialogComponent } from './shared/file-upload-dialog/file-upload-dialog.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { EmrInputComponent } from './shared/emr-input/emr-input.component';
import { CardiovascularFormComponent } from './component/assessments-tab/cardiovascular-form/cardiovascular-form.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { StudentPatientSelectDialogComponent } from './component/student-patient-select-dialog/student-patient-select-dialog.component';
import { StudentListComponent } from './pages/student-list/student-list.component';
import { PatientHistoryFormComponent } from './component/patient-history-form/patient-history-form.component';
import { AdministerMedDialogComponent } from './shared/administer-med-dialog/administer-med-dialog.component';
import { OrderEditDialog } from './shared/order-edit-dialog/order-edit-dialog.component';
import { ConfirmationDialogComponent } from './shared/confirmation-dialog/confirmation-dialog.component';
import { PsychosocialFormComponent } from './component/assessments-tab/psychosocial-form/psychosocial-form.component';
import { IntegumentaryFormComponent } from './component/assessments-tab/integumentary-form/integumentary-form.component';
import { AssessmentsHistoryTabComponent } from './component/assessments-history-tab/assessments-history-tab.component';
import { EmrCheckboxComponent } from './shared/emr-checkbox/emr-checkbox.component';
import { EmrCheckboxGroupComponent } from './shared/emr-checkbox-group/emr-checkbox-group.component';
import { AssessmentRowComponent } from './component/assessments-tab/assessment-row/assessment-row.component';
import { IntegumentaryInfoComponent } from './component/assessments-history-tab/integumentary-info/integumentary-info.component';
import { PsychosocialInfoComponent } from './component/assessments-history-tab/psychosocial-info/psychosocial-info.component';
import { GenitourinaryInfoComponent } from './component/assessments-history-tab/genitourinary-info/genitourinary-info.component';
import { GastrointestinalInfoComponent } from './component/assessments-history-tab/gastrointestinal-info/gastrointestinal-info.component';
import { MusculoskeletalInfoComponent } from './component/assessments-history-tab/musculoskeletal-info/musculoskeletal-info.component';
import { RespiratoryInfoComponent } from './component/assessments-history-tab/respiratory-info/respiratory-info.component';
import { EmrListComponent } from './shared/emr-list/emr-list.component';
import { AssessmentInfoComponent } from './component/assessments-history-tab/assessment-info/assessment-info.component';
import { NeurologicalFormComponent } from './component/assessments-tab/neurological-form/neurological-form.component';
import { CardiovascularInfoComponent } from './component/assessments-history-tab/cardiovascular-info/cardiovascular-info.component';
import { NeurologicalInfoComponent } from './component/assessments-history-tab/neurological-info/neurological-info.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { SettingsProfileComponent } from './pages/settings-profile/settings-profile.component';
import { SettingsGeneralComponent } from './pages/settings-general/settings-general.component';
import { SettingsHelpComponent } from './pages/settings-help/settings-help.component';
import { LoginDialogComponent } from './shared/login-dialog/login-dialog.component';
import { PasswordInputComponent } from './shared/password-input/password-input.component';
import { StudentDialogComponent } from './shared/student-dialog/student-dialog.component';

// Firebase DB configuration
// TODO: Move config information to a separate configuration file down the line
const firebaseConfig = {
  apiKey: "AIzaSyCKYZmZdb3EEnUWJ483vp4a8DHr3VQG1Jw",
  authDomain: "calvin-emr.firebaseapp.com",
  projectId: "calvin-emr",
  storageBucket: "calvin-emr.appspot.com",
  messagingSenderId: "796970903777",
  appId: "1:796970903777:web:c5b2fbea226435a5f0afa0",
  measurementId: "G-RKYF0QG1YN"
};

// Initialize firebase
initializeApp(firebaseConfig);

@NgModule({
  imports: [
    AngularFireModule.initializeApp(firebaseConfig), // Initialize firebase
    AngularFirestoreModule, // imports firebase/firestore, only needed for database features
    AngularFireAuthModule, // imports firebase/auth, only needed for auth features
    BrowserModule,
    AppRoutingModule,
    MatButtonModule,
    MatToolbarModule,
    MatSidenavModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatListModule,
    MatCardModule,
    MatTabsModule,
    FormsModule,
    MatTableModule,
    MatMenuModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatCheckboxModule,
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts')
    }),
    MatSelectModule,
    MatExpansionModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    MatPaginatorModule,
    MatAutocompleteModule,
    DxSchedulerModule,
    DxFileUploaderModule,
    DragDropModule,
    MatDividerModule,
    MatGridListModule,
  ],
  declarations: [
    AppComponent,
    MainNavComponent,
    LoginComponent,
    AboutUsComponent,
    PageNotFoundComponent,
    PatientDashboardComponent,
    ProviderChartsTabComponent,
    MarTabComponent,
    OrderFormComponent,
    EmrTableComponent,
    ProviderChartsTabComponent,
    OrderFormComponent,
    PatientListComponent,
    CreatePatientComponent,
    VitalsTabComponent,
    PageComponent,
    TabComponent,
    VitalsFormComponent,
    VitalsChartComponent,
    NoteFormComponent,
    AssessmentsTabComponent,
    ExpansionPanelComponent,
    GenitourinaryFormComponent,
    MusculoskeletalFormComponent,
    GastrointestinalFormComponent,
    RespiratoryFormComponent,
    MedicationListComponent,
    MedDialogComponent,
    UniqueEntryValidatorDirective,
    PatientListDialogComponent,
    FileUploadDialogComponent,
    EmrInputComponent,
    CardiovascularFormComponent,
    ForgotPasswordComponent,
    ChangePasswordComponent,
    StudentPatientSelectDialogComponent,
    StudentListComponent,
    PatientHistoryFormComponent,
    AdministerMedDialogComponent,
    OrderEditDialog,
    ConfirmationDialogComponent,
    PsychosocialFormComponent,
    IntegumentaryFormComponent,
    AssessmentsHistoryTabComponent,
    EmrCheckboxComponent,
    EmrCheckboxGroupComponent,
    AssessmentRowComponent,
    IntegumentaryInfoComponent,
    PsychosocialInfoComponent,
    GenitourinaryInfoComponent,
    GastrointestinalInfoComponent,
    MusculoskeletalInfoComponent,
    RespiratoryInfoComponent,
    EmrListComponent,
    AssessmentInfoComponent,
    NeurologicalFormComponent,
    CardiovascularInfoComponent,
    NeurologicalInfoComponent,
    SettingsComponent,
    SettingsProfileComponent,
    SettingsGeneralComponent,
    SettingsHelpComponent,
    LoginDialogComponent,
    PasswordInputComponent,
    StudentDialogComponent,
  ],
  providers: [
    AuthService,
    AuthGuard,
    LoginGuard,
    AdminGuard,
    PatientService,
    MedicationService,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
