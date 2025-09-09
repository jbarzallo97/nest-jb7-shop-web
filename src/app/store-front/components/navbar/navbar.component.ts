import { User } from '@/auth/interfaces/user.interface';
import { AuthService } from '@/auth/services/auth.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'front-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  public user$ = this.authService.user$;
  public authStatus$ = this.authService.authStatus$;
  public isAdmin$ = this.authService.isAdmin$;

  constructor(
    private authService: AuthService,
  ) {}

  onLogout() {
    this.authService.logout();
  }
}
