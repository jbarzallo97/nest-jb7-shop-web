import { AuthService } from '@/auth/services/auth.service';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {
  loginForm: FormGroup;
  hasError = false;
  isPosting = false;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ){
    this.loginForm = this.fb.group({
      email: ['test1@google.com', [Validators.required, Validators.email]],
      password: ['Abc123', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.hasError = true;
      setTimeout(() => {
        this.hasError = false;
      }, 2000);
      return;
    }

    const { email, password } = this.loginForm.value;

    this.authService
      .login(email, password)
      .subscribe(isAuthenticated => {
        if (isAuthenticated) {
          this.router.navigateByUrl('/', { replaceUrl: true });
          return;
        }
        this.hasError = true;
        setTimeout(() => {
          this.hasError = false;
        }, 2000);
    });
  }


}
