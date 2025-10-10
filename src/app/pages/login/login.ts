import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  email = '';
  password = '';
  rememberMe = false;
  isLoading = false;
  errorMessage = '';

  constructor(private router: Router) {}

  onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';

    setTimeout(() => {
      if (this.email && this.password) {
        console.log('Login realizado:', { email: this.email, rememberMe: this.rememberMe });
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Por favor, preencha todos os campos';
      }
      this.isLoading = false;
    }, 1500);
  }

  loginWithGithub(): void {
    console.log('Login com GitHub');
  }

  loginWithGoogle(): void {
    console.log('Login com Google');
  }
}
