import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
<<<<<<< HEAD
import { FormsModule } from '@angular/forms';
=======
>>>>>>> a35de13e21faa3beca1664513f15be22bb26328f
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainNavComponent } from './main-nav/main-nav.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UserLoginComponent } from './admin/user-login/user-login.component';
import { LoginComponent } from './nav-pages/login/login.component';
import { AboutUsComponent } from './nav-pages/about-us/about-us.component';
import { PageNotFoundComponent } from './nav-pages/page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';
import { EmrTableComponent } from './component/emr-table/emr-table.component';
import { ProviderChartsTabComponent } from './component/provider-charts-tab/provider-charts-tab.component';
import { OrderFormComponent } from './component/order-form/order-form.component';


// Firebase
import { AngularFireModule, FirebaseApp } from "@angular/fire/compat";
import { AngularFireAuthModule } from "@angular/fire/compat/auth";
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { initializeApp } from "firebase/app";
import { UserRegistrationComponent } from './nav-pages/user-registration/user-registration.component';
import { UserProfileComponent } from './user-profile/user-profile.component';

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
<<<<<<< HEAD
    FormsModule,
=======
>>>>>>> a35de13e21faa3beca1664513f15be22bb26328f
    MatTableModule,
    MatMenuModule,
    ReactiveFormsModule,
    MatFormFieldModule,
  ],
  declarations: [
    AppComponent,
    MainNavComponent,
    LoginComponent,
    UserLoginComponent,
    AboutUsComponent,
    PageNotFoundComponent,
    HomeComponent,
<<<<<<< HEAD
    UserRegistrationComponent,
    EmrTableComponent,
    ProviderChartsTabComponent,
    OrderFormComponent,
    UserProfileComponent,
=======
    EmrTableComponent,
    ProviderChartsTabComponent,
    OrderFormComponent,
>>>>>>> a35de13e21faa3beca1664513f15be22bb26328f
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
