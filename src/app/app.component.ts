import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { rehydrate, rehydrateFailure } from './state/auth/auth.actions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'calvin-emr';

  constructor(private store: Store, private router: Router) {
    const auth = getAuth();

    onAuthStateChanged(auth, (user) => {
      if (user !== null) {
        this.store.dispatch(rehydrate({ userId: user.uid }));
      } else {
        this.store.dispatch(rehydrateFailure());
      }
    });
  }
}
