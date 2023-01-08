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
import { PatientDashboardTabComponent } from './dashboard-page/dashboard-tab/dashboard-tab.component';
import { AssessmentsTabComponent } from './dashboard-page/assessments-tab/assessments-tab.component';
import { AssessmentsHistoryTabComponent } from './dashboard-page/assessments-history-tab/assessments-history-tab.component';
import { ProviderChartsTabComponent } from './dashboard-page/provider-charts-tab/provider-charts-tab.component';
import { ProviderOrdersTabComponent } from './dashboard-page/provider-charts-tab/provider-orders-tab/provider-orders-tab.component';
import { ProgressNotesTabComponent } from './dashboard-page/provider-charts-tab/progress-notes-tab/progress-notes-tab.component';
import { MarTabComponent } from './dashboard-page/mar-tab/mar-tab.component';
import { VitalsTabComponent } from './dashboard-page/vitals-tab/vitals-tab.component';
import { NursingOrdersTabComponent } from './dashboard-page/provider-charts-tab/nursing-orders-tab/nursing-orders-tab.component';

// Other components
import { VitalsChartComponent } from './dashboard-page/vitals-tab/vitals-chart/vitals-chart.component';
import { MedicationScheduleComponent } from './dashboard-page/mar-tab/medication-schedule/medication-schedule.component';
import { PrnScheduleComponent } from './dashboard-page/mar-tab/prn-schedule/prn-schedule.component';
import { AdministrationScheduleComponent } from './dashboard-page/mar-tab/administration-schedule/administration-schedule.component';
import { PatientTableComponent } from './patient-table/patient-table.component';
import { PatientSnapshotComponent } from './dashboard-page/patient-snapshot/patient-snapshot.component';

// Assessments
import { AssessmentRowComponent } from './dashboard-page/assessments-tab/assessment-row/assessment-row.component';
import { CardiovascularFormComponent } from './dashboard-page/assessments-tab/cardiovascular-form/cardiovascular-form.component';
import { GastrointestinalFormComponent } from './dashboard-page/assessments-tab/gastrointestinal-form/gastrointestinal-form.component';
import { GenitourinaryFormComponent } from './dashboard-page/assessments-tab/genitourinary-form/genitourinary-form.component';
import { IntegumentaryFormComponent } from './dashboard-page/assessments-tab/integumentary-form/integumentary-form.component';
import { MusculoskeletalFormComponent } from './dashboard-page/assessments-tab/musculoskeletal-form/musculoskeletal-form.component';
import { NeurologicalFormComponent } from './dashboard-page/assessments-tab/neurological-form/neurological-form.component';
import { PsychosocialFormComponent } from './dashboard-page/assessments-tab/psychosocial-form/psychosocial-form.component';
import { RespiratoryFormComponent } from './dashboard-page/assessments-tab/respiratory-form/respiratory-form.component';

// Assessments History
import { AssessmentInfoComponent } from './dashboard-page/assessments-history-tab/assessment-info/assessment-info.component';
import { CardiovascularInfoComponent } from './dashboard-page/assessments-history-tab/cardiovascular-info/cardiovascular-info.component';
import { GastrointestinalInfoComponent } from './dashboard-page/assessments-history-tab/gastrointestinal-info/gastrointestinal-info.component';
import { GenitourinaryInfoComponent } from './dashboard-page/assessments-history-tab/genitourinary-info/genitourinary-info.component';
import { IntegumentaryInfoComponent } from './dashboard-page/assessments-history-tab/integumentary-info/integumentary-info.component';
import { MusculoskeletalInfoComponent } from './dashboard-page/assessments-history-tab/musculoskeletal-info/musculoskeletal-info.component';
import { NeurologicalInfoComponent } from './dashboard-page/assessments-history-tab/neurological-info/neurological-info.component';
import { PsychosocialInfoComponent } from './dashboard-page/assessments-history-tab/psychosocial-info/psychosocial-info.component';
import { RespiratoryInfoComponent } from './dashboard-page/assessments-history-tab/respiratory-info/respiratory-info.component';

// Forms
import { PatientFormComponent } from './create-patient-page/patient-form/patient-form.component';
import { HistoryAndPhysicalTabComponent } from './dashboard-page/provider-charts-tab/history-and-physical-tab/history-and-physical-tab.component';
import { OrderFormComponent } from './dashboard-page/provider-charts-tab/provider-orders-tab/order-form/order-form.component';
import { RichTextFormComponent } from './dashboard-page/provider-charts-tab/rich-text-form/rich-text-form.component';
import { VitalsFormComponent } from './dashboard-page/vitals-tab/vitals-form/vitals-form.component';

// Dialogs
import { AdministerMedDialogComponent } from './dashboard-page/mar-tab/administer-med-dialog/administer-med-dialog.component';
import { OrderEditDialogComponent } from './dashboard-page/provider-charts-tab/provider-orders-tab/order-edit-dialog/order-edit-dialog.component';
import { NoteDialogComponent } from './dashboard-page/provider-charts-tab/note-dialog/note-dialog.component';
import { OrderViewDialogComponent } from './dashboard-page/provider-charts-tab/provider-orders-tab/order-view-dialog/order-view-dialog.component';
import { UIModule } from '../ui/ui.module';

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
    RichTextFormComponent,
    VitalsFormComponent,

    // Dialogs
    AdministerMedDialogComponent,
    OrderEditDialogComponent,
    NoteDialogComponent,

    VitalsChartComponent,
    MedicationScheduleComponent,
    PrnScheduleComponent,
    AdministrationScheduleComponent,
    OrderViewDialogComponent,
    PatientTableComponent,
    PatientSnapshotComponent,
    NursingOrdersTabComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    MatCheckboxModule,
    PatientsRoutingModule,
    UIModule,

    NgxEchartsModule.forRoot({
      echarts: () => import('echarts'),
    }),
    DxSchedulerModule,
  ],
  providers: [],
  exports: [PatientDashboardComponent],
})
export class PatientsModule {}
