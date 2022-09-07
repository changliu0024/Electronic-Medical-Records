import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { NgxEchartsModule } from 'ngx-echarts'; // for Vitals chart
import { DxSchedulerModule } from 'devextreme-angular'; // for MAR tab

import { PatientsRoutingModule } from './patients-routing.module';
import { PatientsHomePageComponent } from './patients-home-page/patients-home-page';
import { PatientListPageComponent } from './patient-list-page/patient-list-page.component';
import { CreatePatientPageComponent } from './create-patient-page/create-patient-page.component';
import { PatientDashboardComponent } from './dashboard-page/dashboard-page.component';

// Tabs
import { PatientDashboardTabComponent } from './dashboard-tab/dashboard-tab.component';
import { AssessmentsTabComponent } from './assessments-tab/assessments-tab.component';
import { AssessmentsHistoryTabComponent } from './assessments-history-tab/assessments-history-tab.component';
import { ProviderChartsTabComponent } from './provider-charts-tab/provider-charts-tab.component';
import { ProviderOrdersTabComponent } from './provider-orders-tab/provider-orders-tab.component';
import { ProgressNotesTabComponent } from './progress-notes-tab/progress-notes-tab.component';
import { MarTabComponent } from './mar/mar-tab/mar-tab.component';
import { VitalsTabComponent } from './vitals-tab/vitals-tab.component';

// Other components
import { VitalsChartComponent } from './vitals-tab/vitals-chart/vitals-chart.component';
import { MedicationScheduleComponent } from './mar/medication-schedule/medication-schedule.component';
import { PrnScheduleComponent } from './mar/prn-schedule/prn-schedule.component';
import { AdministrationScheduleComponent } from './mar/administration-schedule/administration-schedule.component';

// Services
import { AuthService } from '../shared/services/auth.service';
import { MedicationService } from '../shared/services/medication.service';
import { PatientService } from '../shared/services/patient.service';
import { UserService } from '../shared/services/user.service';
import { MessageService } from 'primeng/api';
import { ToastService } from '../shared/services/toast.service';

// Assessments
import { AssessmentRowComponent } from './assessments-tab/assessment-row/assessment-row.component';
import { CardiovascularFormComponent } from './assessments-tab/cardiovascular-form/cardiovascular-form.component';
import { GastrointestinalFormComponent } from './assessments-tab/gastrointestinal-form/gastrointestinal-form.component';
import { GenitourinaryFormComponent } from './assessments-tab/genitourinary-form/genitourinary-form.component';
import { IntegumentaryFormComponent } from './assessments-tab/integumentary-form/integumentary-form.component';
import { MusculoskeletalFormComponent } from './assessments-tab/musculoskeletal-form/musculoskeletal-form.component';
import { NeurologicalFormComponent } from './assessments-tab/neurological-form/neurological-form.component';
import { PsychosocialFormComponent } from './assessments-tab/psychosocial-form/psychosocial-form.component';
import { RespiratoryFormComponent } from './assessments-tab/respiratory-form/respiratory-form.component';

// Assessments History
import { AssessmentInfoComponent } from './assessments-history-tab/assessment-info/assessment-info.component';
import { CardiovascularInfoComponent } from './assessments-history-tab/cardiovascular-info/cardiovascular-info.component';
import { GastrointestinalInfoComponent } from './assessments-history-tab/gastrointestinal-info/gastrointestinal-info.component';
import { GenitourinaryInfoComponent } from './assessments-history-tab/genitourinary-info/genitourinary-info.component';
import { IntegumentaryInfoComponent } from './assessments-history-tab/integumentary-info/integumentary-info.component';
import { MusculoskeletalInfoComponent } from './assessments-history-tab/musculoskeletal-info/musculoskeletal-info.component';
import { NeurologicalInfoComponent } from './assessments-history-tab/neurological-info/neurological-info.component';
import { PsychosocialInfoComponent } from './assessments-history-tab/psychosocial-info/psychosocial-info.component';
import { RespiratoryInfoComponent } from './assessments-history-tab/respiratory-info/respiratory-info.component';

// Forms
import { PatientFormComponent } from './create-patient-page/patient-form/patient-form.component';
import { HistoryAndPhysicalTabComponent } from './history-and-physical-tab/history-and-physical-tab.component';
import { OrderFormComponent } from './provider-orders-tab/order-form/order-form.component';
import { NoteFormComponent } from './progress-notes-tab/note-form/note-form.component';
import { VitalsFormComponent } from './vitals-tab/vitals-form/vitals-form.component';

// Dialogs
import { AdministerMedDialogComponent } from './mar/administer-med-dialog/administer-med-dialog.component';
import { OrderEditDialogComponent } from './provider-orders-tab/order-edit-dialog/order-edit-dialog.component';
import { NoteEditDialogComponent } from './progress-notes-tab/note-edit-dialog/note-edit-dialog.component';
import { OrderViewDialogComponent } from './provider-orders-tab/order-view-dialog/order-view-dialog.component';

// PrimeNG
import { PanelModule } from 'primeng/panel';
import { TabViewModule } from 'primeng/tabview';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { AccordionModule } from 'primeng/accordion';
import { MenuModule } from 'primeng/menu';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { EditorModule } from 'primeng/editor';
import { DividerModule } from 'primeng/divider';
import { CheckboxModule } from 'primeng/checkbox';
import { FileUploadModule } from 'primeng/fileupload';
import { FieldsetModule } from 'primeng/fieldset';

// Guards
import { AuthGuard } from '../shared/guards/auth.guard';
import { AdminGuard } from '../shared/guards/admin.guard';

@NgModule({
  declarations: [
    PatientsHomePageComponent,
    PatientListPageComponent,
    CreatePatientPageComponent,
    PatientDashboardComponent,

    // Tabs
    PatientDashboardTabComponent,
    AssessmentsTabComponent,
    AssessmentsHistoryTabComponent,
    ProviderChartsTabComponent,
    ProviderOrdersTabComponent,
    ProgressNotesTabComponent,
    MarTabComponent,
    VitalsTabComponent,

    // Assessments
    AssessmentRowComponent,
    CardiovascularFormComponent,
    GastrointestinalFormComponent,
    GenitourinaryFormComponent,
    IntegumentaryFormComponent,
    MusculoskeletalFormComponent,
    NeurologicalFormComponent,
    PsychosocialFormComponent,
    RespiratoryFormComponent,

    // Assessments History
    AssessmentInfoComponent,
    CardiovascularInfoComponent,
    GastrointestinalInfoComponent,
    GenitourinaryInfoComponent,
    IntegumentaryInfoComponent,
    MusculoskeletalInfoComponent,
    NeurologicalInfoComponent,
    PsychosocialInfoComponent,
    RespiratoryInfoComponent,

    // Forms
    PatientFormComponent,
    HistoryAndPhysicalTabComponent,
    OrderFormComponent,
    NoteFormComponent,
    VitalsFormComponent,

    // Dialogs
    AdministerMedDialogComponent,
    OrderEditDialogComponent,
    NoteEditDialogComponent,

    VitalsChartComponent,
    MedicationScheduleComponent,
    PrnScheduleComponent,
    AdministrationScheduleComponent,
    OrderViewDialogComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    MatCheckboxModule,
    PatientsRoutingModule,

    NgxEchartsModule.forRoot({
      echarts: () => import('echarts'),
    }),
    DxSchedulerModule,

    // PrimeNG
    PanelModule,
    TabViewModule,
    ProgressSpinnerModule,
    ProgressBarModule,
    AccordionModule,
    MenuModule,
    TableModule,
    InputTextModule,
    InputNumberModule,
    DropdownModule,
    ButtonModule,
    EditorModule,
    DividerModule,
    CheckboxModule,
    FileUploadModule,
    FieldsetModule,
  ],
  providers: [
    AuthService,
    MedicationService,
    PatientService,
    UserService,
    MessageService,
    ToastService,
    AuthGuard,
    AdminGuard,
  ],
})
export class PatientsModule {}
