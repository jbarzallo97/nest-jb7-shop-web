import { AuthService } from '@/auth/services/auth.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard-layout',
  templateUrl: './admin-dashboard-layout.component.html',
  styleUrls: ['./admin-dashboard-layout.component.css']
})
export class AdminDashboardLayoutComponent {
  public user$ = this.authService.user$;

  constructor(
    private authService: AuthService,
  ) {}

  onLogout() {
    this.authService.logout();
  }
}
