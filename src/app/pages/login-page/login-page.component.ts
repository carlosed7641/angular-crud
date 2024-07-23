import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Form, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.less'
})
export class LoginPageComponent {

  private fb: FormBuilder = inject(FormBuilder);
  private loginService: LoginService = inject(LoginService);
  private router: Router = inject(Router);
  public spanText = 'Mostrar'
  public passwordInputType = 'password';
  public error = false;

  loginForm = this.fb.group({
    email: ['carloscastro@gmail.com', [Validators.required, Validators.email]],
    password: ['Junior11', [Validators.required]]
  });

  onSignIn() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      this.loginService.loginUser(email!, password!)
        .subscribe(user => {
          if (user)  {
            localStorage.setItem('token', 'ABC123');
            this.router.navigate(['/']);
          }

          this.error = true;

        });
    }
  }

  showPassword() {
    this.spanText = this.spanText === 'Mostrar' ? 'Ocultar' : 'Mostrar';
    this.passwordInputType = this.passwordInputType === 'password' ? 'text' : 'password';
  }
}
