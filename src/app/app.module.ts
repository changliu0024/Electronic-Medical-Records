import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PatientHeaderComponent } from './patient-header/patient-header.component';
import { MainContainerComponent } from './main-container/main-container.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UserLoginComponent } from './user-login/user-login.component';

// Firebase
// import { AngularFireModule } from "@angular/fire/compat";
// import { AngularFireAuthModule } from "@angular/fire/compat/auth";
// import { AngularFirestoreModule } from '@angular/fire/compat/firestore';

// Firebase DB configuration
// TODO: Move config information to configuration file down the line
const firebaseConfig = {
  apiKey: "AIzaSyCKYZmZdb3EEnUWJ483vp4a8DHr3VQG1Jw",
  authDomain: "calvin-emr.firebaseapp.com",
  projectId: "calvin-emr",
  storageBucket: "calvin-emr.appspot.com",
  messagingSenderId: "796970903777",
  appId: "1:796970903777:web:c5b2fbea226435a5f0afa0",
  measurementId: "G-RKYF0QG1YN"
};

@NgModule({
  declarations: [
    AppComponent,
    PatientHeaderComponent,
    MainContainerComponent,
    UserLoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    MatSidenavModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
