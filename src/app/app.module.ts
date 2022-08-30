// Angular Core + other important modules
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { environment } from 'src/environments/environment';

// Firebase
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { initializeApp } from 'firebase/app';

// Angular Material
import { MatCheckboxModule } from '@angular/material/checkbox';

// PrimeNG
import { MenubarModule } from 'primeng/menubar';
import { SidebarModule } from 'primeng/sidebar';
import { MenuModule } from 'primeng/menu';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DialogModule } from 'primeng/dialog';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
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
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { EditorModule } from 'primeng/editor';
import { CalendarModule } from 'primeng/calendar';
import { AccordionModule } from 'primeng/accordion';
import { FieldsetModule } from 'primeng/fieldset';
import { FileUploadModule } from 'primeng/fileupload';
import { DividerModule } from 'primeng/divider';
import { ToastModule } from 'primeng/toast';

// PrimeNG Services
import { MessageService } from 'primeng/api';

// Application stuff
import { AppRoutingModule } from './app-routing.module';
import { SettingsModule } from './settings/settings.module';
import { SharedModule } from './shared/shared.module';
import { AppComponent } from './app.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { PageComponent } from './shared/page.component';
import { VitalsChartComponent } from './tabs/vitals-tab/vitals-chart/vitals-chart.component';
import { MedicationScheduleComponent } from './tabs/mar-tab/medication-schedule/medication-schedule.component';
import { PrnScheduleComponent } from './tabs/mar-tab/prn-schedule/prn-schedule.component';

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

// Pages
import { LoginComponent } from './pages/login/login.component';
import { PatientListComponent } from './pages/patient-list/patient-list.component';
import { CreatePatientComponent } from './pages/create-patient/create-patient.component';
import { PatientDashboardComponent } from './pages/patient-dashboard/patient-dashboard.component';
import { StudentListComponent } from './pages/student-list/student-list.component';
import { MedicationListComponent } from './pages/medication-list/medication-list.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';

// Services
import { AboutService } from './shared/services/about.service';
import { AuthService } from './shared/services/auth.service';
import { MedicationService } from './shared/services/medication.service';
import { PatientService } from './shared/services/patient.service';
import { UserService } from './shared/services/user.service';
import { ToastService } from './shared/services/toast.service';

// Tabs
import { PatientDashboardTabComponent } from './pages/patient-dashboard/tab.component';
import { ProviderChartsTabComponent } from './tabs/provider-charts-tab/provider-charts-tab.component';
import { ProviderOrdersTabComponent } from './tabs/provider-orders-tab/provider-orders-tab.component';
import { ProgressNotesTabComponent } from './tabs/progress-notes-tab/progress-notes-tab.component';
import { MarTabComponent } from './tabs/mar-tab/mar-tab.component';
import { VitalsTabComponent } from './tabs/vitals-tab/vitals-tab.component';

// Forms
import { PatientFormComponent } from './pages/create-patient/patient-form/patient-form.component';
import { PatientHistoryFormComponent } from './tabs/history-and-physical-tab/history-and-physical-tab.component';
import { OrderFormComponent } from './tabs/provider-orders-tab/order-form/order-form.component';
import { NoteFormComponent } from './tabs/progress-notes-tab/note-form/note-form.component';
import { VitalsFormComponent } from './tabs/vitals-tab/vitals-form/vitals-form.component';

// Dialogs
import { AdministerMedDialogComponent } from './tabs/mar-tab/administer-med-dialog/administer-med-dialog.component';
import { MedicationDialogComponent } from './pages/medication-list/med-dialog/med-dialog.component';
import { OrderEditDialogComponent } from './tabs/provider-orders-tab/order-edit-dialog/order-edit-dialog.component';
import { NoteEditDialogComponent } from './tabs/progress-notes-tab/note-edit-dialog/note-edit-dialog.component';
import { PatientListDialogComponent } from './pages/patient-list/patient-list-dialog/patient-list-dialog.component';
import { StudentPatientSelectDialogComponent } from './pages/student-list/student-patient-select-dialog/student-patient-select-dialog.component';
import { StudentDialogComponent } from './pages/student-list/student-dialog/student-dialog.component';

// Other libraries
import { NgxEchartsModule } from 'ngx-echarts'; // for Vitals chart
import { DxSchedulerModule } from 'devextreme-angular'; // for MAR tab

// Guard
import { AdminGuard } from './shared/guards/admin.guard';
import { AuthGuard } from './shared/guards/auth.guard';
import { LoginGuard } from './shared/guards/login.guard';

// Initialize firebase
initializeApp(environment.firebaseConfig);

@NgModule({
  imports: [
    // Firebase
    AngularFireModule.initializeApp(environment.firebaseConfig), // Initialize firebase
    AngularFirestoreModule, // imports firebase/firestore, only needed for database features
    AngularFireAuthModule, // imports firebase/auth, only needed for auth features

    // Application modules
    SharedModule,
    SettingsModule,

    // Angular
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatCheckboxModule,

    // PrimeNG
    MenubarModule,
    SidebarModule,
    MenuModule,
    ProgressBarModule,
    ProgressSpinnerModule,
    DialogModule,
    DynamicDialogModule,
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
    OverlayPanelModule,
    EditorModule,
    CalendarModule,
    AccordionModule,
    FieldsetModule,
    FileUploadModule,
    DividerModule,
    ToastModule,

    // Other libraries
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts'),
    }),
    DxSchedulerModule,
  ],
  declarations: [
    AppComponent,
    NavBarComponent,
    LoginComponent,
    AboutUsComponent,
    PageNotFoundComponent,
    PatientDashboardComponent,
    ProviderChartsTabComponent,
    MarTabComponent,
    OrderFormComponent,
    ProviderChartsTabComponent,
    OrderFormComponent,
    PatientListComponent,
    CreatePatientComponent,
    VitalsTabComponent,
    PageComponent,
    PatientDashboardTabComponent,
    VitalsFormComponent,
    VitalsChartComponent,
    NoteFormComponent,
    AssessmentsTabComponent,
    GenitourinaryFormComponent,
    MusculoskeletalFormComponent,
    GastrointestinalFormComponent,
    RespiratoryFormComponent,
    MedicationListComponent,
    MedicationDialogComponent,
    PatientListDialogComponent,
    CardiovascularFormComponent,
    ForgotPasswordComponent,
    StudentPatientSelectDialogComponent,
    StudentListComponent,
    PatientHistoryFormComponent,
    AdministerMedDialogComponent,
    OrderEditDialogComponent,
    PsychosocialFormComponent,
    IntegumentaryFormComponent,
    AssessmentsHistoryTabComponent,
    AssessmentRowComponent,
    IntegumentaryInfoComponent,
    PsychosocialInfoComponent,
    GenitourinaryInfoComponent,
    GastrointestinalInfoComponent,
    MusculoskeletalInfoComponent,
    RespiratoryInfoComponent,
    AssessmentInfoComponent,
    NeurologicalFormComponent,
    CardiovascularInfoComponent,
    NeurologicalInfoComponent,
    StudentDialogComponent,
    ProviderOrdersTabComponent,
    ProgressNotesTabComponent,
    NoteEditDialogComponent,
    PatientFormComponent,
    MedicationScheduleComponent,
    PrnScheduleComponent,
  ],
  providers: [
    // Services
    AboutService,
    AuthService,
    MedicationService,
    PatientService,
    UserService,
    MessageService,
    ToastService,

    // Guards
    AdminGuard,
    AuthGuard,
    LoginGuard,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
