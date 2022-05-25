import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { patientsPath } from '../global';
import { UserService } from '../services/user.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {

  constructor(
    public userService: UserService,
    public router: Router
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.checkIsAdmin();
  }

  checkIsAdmin() {
    if (this.userService.getCurrentUserRole().toLocaleLowerCase() == "admin") {
      return true;
    }

    // Redirect to the Patient Dashboard page
    return this.router.parseUrl(patientsPath);
  }
}
