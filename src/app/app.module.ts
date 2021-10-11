import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PatientHeaderComponent } from './patient-header/patient-header.component';
import { MainNavComponent } from './main-nav/main-nav.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginComponent } from './nav-pages/login/login.component';
import { AboutUsComponent } from './nav-pages/about-us/about-us.component';
import { PageNotFoundComponent } from './nav-pages/page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';
import { EmrTableComponent } from './emr-table/emr-table.component';
import { ProviderChartsTabComponent } from './provider-charts-tab/provider-charts-tab.component';
import { OrderFormComponent } from './order-form/order-form.component';


@NgModule({
  imports: [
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
    MatTableModule,
    MatMenuModule,
    ReactiveFormsModule,
    MatFormFieldModule,
  ],
  declarations: [
    AppComponent,
    PatientHeaderComponent,
    MainNavComponent,
    LoginComponent,
    AboutUsComponent,
    PageNotFoundComponent,
    HomeComponent,
    EmrTableComponent,
    ProviderChartsTabComponent,
    OrderFormComponent,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
