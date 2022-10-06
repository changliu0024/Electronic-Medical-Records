import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserCredential } from 'firebase/auth';
import { of } from 'rxjs';
import { catchError, concatMap, exhaustMap, map, tap } from 'rxjs/operators';
import { PATH_LOGIN } from 'src/app/login/login.global';
import { PATH_PATIENTS } from 'src/app/patients/patients.global';
import { AuthService } from 'src/app/shared/services/auth.service';
import { UserService } from 'src/app/shared/services/user.service';
import { getUserFromSnapshot } from 'src/app/shared/utils/user.util';
import { AuthActions } from '.';

@Injectable()
export class AuthEffects {
  constructor(
    private actions$: Actions,
    private authService: AuthService,
    private userService: UserService,
    private router: Router
  ) {}

  login$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.login),
      exhaustMap((credentials) =>
        this.authService.login(credentials.username, credentials.password).pipe(
          map((creds: UserCredential) => creds.user),
          concatMap((user) => this.userService.getUser(user.uid)),
          map((snapshot) => AuthActions.loginSuccess({ user: getUserFromSnapshot(snapshot) })),
          catchError((error) => of(AuthActions.loginFailure({ error })))
        )
      )
    );
  });

  loginSuccess$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap((res) => {
          console.log('login success');
          this.router.navigate([PATH_PATIENTS]);
        })
      );
    },
    { dispatch: false }
  );

  logout$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.logout),
      concatMap(() =>
        this.authService.logout().pipe(
          tap(() => {
            this.router.navigateByUrl(PATH_LOGIN);
          }),
          map(() => AuthActions.logout()),
          map(() => ({ type: 'Logged out' }))
        )
      )
    );
  });

  rehydrate$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(AuthActions.rehydrate),
      exhaustMap((action) =>
        this.userService.getUser(action.userId).pipe(
          map((snapshot) => AuthActions.rehydrateSuccess({ user: getUserFromSnapshot(snapshot) })),
          catchError((error) => of(AuthActions.rehydrateFailure()))
        )
      )
    );
  });
}
