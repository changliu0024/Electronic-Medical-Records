// Angular Core + other important modules
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { DragDropModule } from '@angular/cdk/drag-drop';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDividerModule } from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatPaginatorModule } from '@angular/material/paginator';

// PrimeNG
import { MenubarModule } from 'primeng/menubar';
import { SidebarModule } from 'primeng/sidebar';
import { MenuModule } from 'primeng/menu';
import { ProgressBarModule } from 'primeng/progressbar';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { PasswordModule } from 'primeng/password';
import { DropdownModule } from 'primeng/dropdown';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { SplitButtonModule } from 'primeng/splitbutton';
import { SpeedDialModule } from 'primeng/speeddial';
import { TooltipModule } from 'primeng/tooltip';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TabViewModule } from 'primeng/tabview';
import { PanelModule } from 'primeng/panel';
import { EditorModule } from 'primeng/editor';
import { CalendarModule } from 'primeng/calendar';
import { ChartModule } from 'primeng/chart';
import { AccordionModule } from 'primeng/accordion';
import { FieldsetModule } from 'primeng/fieldset';
import { FileUploadModule } from 'primeng/fileupload';

// Firebase
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { initializeApp } from 'firebase/app';

// Application stuff
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainNavComponent } from './main-nav/main-nav.component';

// Assessments
import { AssessmentsTabComponent } from './tabs/assessments-tab/assessments-tab.component';
import { AssessmentRowComponent } from './tabs/assessments-tab/assessment-row/assessment-row.component';
import { CardiovascularFormComponent } from './tabs/assessments-tab/cardiovascular-form/cardiovascular-form.component';
import { GastrointestinalFormComponent } from './tabs/assessments-tab/gastrointestinal-form/gastrointestinal-form.component';
import { GenitourinaryFormComponent } from './tabs/assessments-tab/genitourinary-form/genitourinary-form.component';
import { IntegumentaryFormComponent } from './tabs/assessments-tab/integumentary-form/integumentary-form.component';
import { MusculoskeletalFormComponent } from './tabs/assessments-tab/musculoskeletal-form/musculoskeletal-form.component';
import { NeurologicalFormComponent } from './tabs/assessments-tab/neurological-form/neurological-form.component';
import { PsychosocialFormComponent } from './tabs/assessments-tab/psychosocial-form/psychosocial-form.component';
import { RespiratoryFormComponent } from './tabs/assessments-tab/respiratory-form/respiratory-form.component';

// Assessments History
import { AssessmentsHistoryTabComponent } from './tabs/assessments-history-tab/assessments-history-tab.component';
import { AssessmentInfoComponent } from './tabs/assessments-history-tab/assessment-info/assessment-info.component';
import { CardiovascularInfoComponent } from './tabs/assessments-history-tab/cardiovascular-info/cardiovascular-info.component';
import { GastrointestinalInfoComponent } from './tabs/assessments-history-tab/gastrointestinal-info/gastrointestinal-info.component';
import { GenitourinaryInfoComponent } from './tabs/assessments-history-tab/genitourinary-info/genitourinary-info.component';
import { IntegumentaryInfoComponent } from './tabs/assessments-history-tab/integumentary-info/integumentary-info.component';
import { MusculoskeletalInfoComponent } from './tabs/assessments-history-tab/musculoskeletal-info/musculoskeletal-info.component';
import { NeurologicalInfoComponent } from './tabs/assessments-history-tab/neurological-info/neurological-info.component';
import { PsychosocialInfoComponent } from './tabs/assessments-history-tab/psychosocial-info/psychosocial-info.component';
import { RespiratoryInfoComponent } from './tabs/assessments-history-tab/respiratory-info/respiratory-info.component';

// Directives
import { UniqueEntryValidatorDirective } from './directives/unique-entry.directive';

// Guards
import { AuthGuard } from './guards/auth.guard';
import { LoginGuard } from './guards/login.guard';
import { AdminGuard } from './guards/admin.guard';

// Pages
import { LoginComponent } from './pages/login/login.component';
import { PatientListComponent } from './pages/patient-list/patient-list.component';
import { CreatePatientComponent } from './pages/create-patient/create-patient.component';
import { PatientDashboardComponent } from './pages/patient-dashboard/patient-dashboard.component';
import { StudentListComponent } from './pages/student-list/student-list.component';
import { MedicationListComponent } from './pages/medication-list/medication-list.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { ChangePasswordComponent } from './pages/change-password/change-password.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { SettingsProfileComponent } from './pages/settings-profile/settings-profile.component';
import { SettingsGeneralComponent } from './pages/settings-general/settings-general.component';
import { SettingsHelpComponent } from './pages/settings-help/settings-help.component';

// Services
import { AboutService } from './services/about.service';
import { AuthService } from './services/auth.service';
import { MedicationService } from './services/medication.service';
import { PatientService } from './services/patient.service';
import { UserService } from './services/user.service';

// Shared
import { AdministerMedDialogComponent } from './shared/administer-med-dialog/administer-med-dialog.component';
import { ConfirmationDialogComponent } from './shared/confirmation-dialog/confirmation-dialog.component';
import { EmrCheckboxComponent } from './shared/emr-checkbox/emr-checkbox.component';
import { EmrCheckboxGroupComponent } from './shared/emr-checkbox-group/emr-checkbox-group.component';
import { EmrInputComponent } from './shared/emr-input/emr-input.component';
import { EmrListComponent } from './shared/emr-list/emr-list.component';
import { EmrTableComponent } from './shared/emr-table/emr-table.component';
import { ExpansionPanelComponent } from './shared/expansion-panel/expansion-panel.component';
import { FileUploadDialogComponent } from './shared/file-upload-dialog/file-upload-dialog.component';
import { LoginDialogComponent } from './shared/login-dialog/login-dialog.component';
import { MedDialogComponent } from './shared/med-dialog/med-dialog.component';
import { OrderEditDialogComponent } from './shared/order-edit-dialog/order-edit-dialog.component';
import { OrderFormComponent } from './shared/order-form/order-form.component';
import { PageComponent } from './shared/page.component';
import { PasswordInputComponent } from './shared/password-input/password-input.component';
import { StudentDialogComponent } from './shared/student-dialog/student-dialog.component';
import { TabComponent } from './shared/tab.component';

// Tabs
import { MarTabComponent } from './tabs/mar-tab/mar-tab.component';
import { VitalsTabComponent } from './tabs/vitals-tab/vitals-tab.component';
import { ProviderChartsTabComponent } from './tabs/provider-charts-tab/provider-charts-tab.component';

// Other components
import { VitalsFormComponent } from './shared/vitals-form/vitals-form.component';
import { VitalsChartComponent } from './component/vitals-chart/vitals-chart.component';
import { NoteFormComponent } from './shared/note-form/note-form.component';
import { PatientListDialogComponent } from './component/patient-list-dialog/patient-list-dialog.component';
import { StudentPatientSelectDialogComponent } from './component/student-patient-select-dialog/student-patient-select-dialog.component';
import { PatientHistoryFormComponent } from './tabs/history-and-physical-tab/history-and-physical-tab.component';

// Other libraries
import { NgxEchartsModule } from 'ngx-echarts'; // for Vitals chart
import { DxFileUploaderModule, DxSchedulerModule } from 'devextreme-angular';
import { ProviderOrdersTabComponent } from './tabs/provider-orders-tab/provider-orders-tab.component';
import { ProgressNotesTabComponent } from './tabs/progress-notes-tab/progress-notes-tab.component'; // for the MAR scheduler
import { HttpClientModule } from '@angular/common/http';
import { HtmlDialogComponent } from './shared/html-dialog/html-dialog.component';
import { NoteEditDialogComponent } from './shared/note-edit-dialog/note-edit-dialog.component';
import { PatientFormComponent } from './shared/patient-form/patient-form.component';

// Firebase DB configuration
// TODO: Move config information to a separate configuration file down the line
const firebaseConfig = {
  apiKey: 'AIzaSyCKYZmZdb3EEnUWJ483vp4a8DHr3VQG1Jw',
  authDomain: 'calvin-emr.firebaseapp.com',
  projectId: 'calvin-emr',
  storageBucket: 'calvin-emr.appspot.com',
  messagingSenderId: '796970903777',
  appId: '1:796970903777:web:c5b2fbea226435a5f0afa0',
  measurementId: 'G-RKYF0QG1YN',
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

    // PrimeNG
    MenubarModule,
    SidebarModule,
    MenuModule,
    ProgressBarModule,
    DialogModule,
    InputTextModule,
    InputTextareaModule,
    InputNumberModule,
    PasswordModule,
    DropdownModule,
    CheckboxModule,
    ButtonModule,
    SplitButtonModule,
    SpeedDialModule,
    TooltipModule,
    CardModule,
    TableModule,
    TabViewModule,
    PanelModule,
    EditorModule,
    CalendarModule,
    ChartModule,
    AccordionModule,
    FieldsetModule,
    FileUploadModule,

    NgxEchartsModule.forRoot({
      echarts: () => import('echarts'),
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
    HttpClientModule,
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
    OrderEditDialogComponent,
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
    ProviderOrdersTabComponent,
    ProgressNotesTabComponent,
    HtmlDialogComponent,
    NoteEditDialogComponent,
    PatientFormComponent,
  ],
  providers: [
    // Services
    AboutService,
    AuthService,
    MedicationService,
    PatientService,
    UserService,

    // Guards
    AdminGuard,
    AuthGuard,
    LoginGuard,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
