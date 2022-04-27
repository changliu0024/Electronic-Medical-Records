import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-main-nav',
  templateUrl: './main-nav.component.html',
  styleUrls: ['./main-nav.component.scss']
})
export class MainNavComponent implements OnInit {

  constructor(private auth: AuthService,
    private userService: UserService) { }

  ngOnInit(): void {
  }

  logout() {
    this.auth.logout();
  }

  get isAdmin() {
    return this.userService.isCurrentUserAdmin();
  }
}
