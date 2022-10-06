// Angular Core + other important modules
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { LoginModule } from './login/login.module';
import { PatientsModule } from './patients/patients.module';
import { StudentsModule } from './students/students.module';
import { MedicationsModule } from './medications/medications.module';
import { SettingsModule } from './settings/settings.module';
import { AboutUsModule } from './about-us/about-us.module';
import { SharedModule } from './shared/shared.module';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { AuthEffects } from './state/auth/auth.effects';
import { AdminEffects } from './state/admin/admin.effects';
import { authReducer } from './state/auth/auth.reducer';
import { adminReducer } from './state/admin/admin.reducer';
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
import { DropdownModule } from 'primeng/dropdown';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { SplitButtonModule } from 'primeng/splitbutton';
import { TooltipModule } from 'primeng/tooltip';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { PanelModule } from 'primeng/panel';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { DividerModule } from 'primeng/divider';
import { ToastModule } from 'primeng/toast';

// PrimeNG Services
import { MessageService } from 'primeng/api';

// Application stuff
import { AppComponent } from './app.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { PageComponent } from './shared/page.component';

// Pages
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';

// Services
import { AuthService } from './shared/services/auth.service';
import { MedicationService } from './shared/services/medication.service';
import { PatientService } from './shared/services/patient.service';
import { UserService } from './shared/services/user.service';
import { ToastService } from './shared/services/toast.service';

// Dialogs
import { PatientListDialogComponent } from './patients/patient-list-page/patient-list-dialog/patient-list-dialog.component';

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
    LoginModule,
    PatientsModule,
    StudentsModule,
    MedicationsModule,
    SettingsModule,
    AboutUsModule,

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
    DropdownModule,
    CheckboxModule,
    ButtonModule,
    SplitButtonModule,
    TooltipModule,
    CardModule,
    TableModule,
    PanelModule,
    OverlayPanelModule,
    DividerModule,
    ToastModule,
    StoreModule.forRoot({ auth: authReducer, admin: adminReducer }),
    EffectsModule.forRoot([AuthEffects, AdminEffects]),
  ],
  declarations: [
    AppComponent,
    NavBarComponent,
    PageNotFoundComponent,
    PageComponent,
    PatientListDialogComponent,
  ],
  providers: [
    // Services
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
