// Angular Core + other important modules
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { PatientDashboardModule } from './patient-dashboard/patient-dashboard.module';
import { MedicationsModule } from './medications/medications.module';
import { SettingsModule } from './settings/settings.module';
import { SharedModule } from './shared/shared.module';

import { environment } from 'src/environments/environment';

// Firebase
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { initializeApp } from 'firebase/app';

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
import { AppComponent } from './app.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { PageComponent } from './shared/page.component';

// Pages
import { LoginComponent } from './pages/login/login.component';
import { PatientListComponent } from './pages/patient-list/patient-list.component';
import { CreatePatientComponent } from './pages/create-patient/create-patient.component';
import { StudentListComponent } from './pages/student-list/student-list.component';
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

// Forms
import { PatientFormComponent } from './pages/create-patient/patient-form/patient-form.component';

// Dialogs
import { PatientListDialogComponent } from './pages/patient-list/patient-list-dialog/patient-list-dialog.component';
import { StudentPatientSelectDialogComponent } from './pages/student-list/student-patient-select-dialog/student-patient-select-dialog.component';
import { StudentDialogComponent } from './pages/student-list/student-dialog/student-dialog.component';

// Guard
import { AdminGuard } from './shared/guards/admin.guard';
import { AuthGuard } from './shared/guards/auth.guard';
import { LoginGuard } from './shared/guards/login.guard';

// Initialize firebase
initializeApp(environment.firebaseConfig);

// import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
// // firebaseApps previously initialized using initializeApp()
// const db = getFirestore();
// connectFirestoreEmulator(db, 'localhost', 8080);

// import { getApp } from 'firebase/app';
// import { getFunctions, connectFunctionsEmulator } from 'firebase/functions';

// const functions = getFunctions(getApp());
// connectFunctionsEmulator(functions, 'localhost', 5001);

@NgModule({
  imports: [
    // Firebase
    AngularFireModule.initializeApp(environment.firebaseConfig), // Initialize firebase
    AngularFirestoreModule, // imports firebase/firestore, only needed for database features
    AngularFireAuthModule, // imports firebase/auth, only needed for auth features

    // Application modules
    SharedModule,
    PatientDashboardModule,
    MedicationsModule,
    SettingsModule,

    // Angular
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,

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
  ],
  declarations: [
    AppComponent,
    NavBarComponent,
    LoginComponent,
    AboutUsComponent,
    PageNotFoundComponent,
    PatientListComponent,
    CreatePatientComponent,
    PageComponent,
    PatientListDialogComponent,
    ForgotPasswordComponent,
    StudentPatientSelectDialogComponent,
    StudentListComponent,
    StudentDialogComponent,
    PatientFormComponent,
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
