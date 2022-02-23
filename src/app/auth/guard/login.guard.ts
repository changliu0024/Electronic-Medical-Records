import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';

import { AuthService } from 'src/app/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class LoginGuard implements CanActivate {

  constructor(
    public authService: AuthService,
    public router: Router
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const url: string = state.url;
    
    return this.checkLogin(url);
  }

  // TODO: ensure user cannot see login page if they are signed in; we should
  // redirect to the PatientList screen
  checkLogin(url: string): boolean | UrlTree {
    if (this.authService.isLoggedIn) { return false; }
    return true;

    // Store the attempted URL for redirecting
    this.authService.redirectUrl = url;

    // Redirect to the PatientList page
    return this.router.parseUrl('/patients');
  }
  
}
