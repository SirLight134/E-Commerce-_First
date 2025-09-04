import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserAuthService } from '../services/user-auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  constructor(private authService: UserAuthService, private router: Router) {}

  login() {
    this.authService.setToken('fake-jwt-token');
    this.router.navigate(['/products']);
  }

  logout() {
    this.authService.clearToken();
    this.router.navigate(['/login']);
  }
}
