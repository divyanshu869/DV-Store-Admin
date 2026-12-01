
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  email = '';
  password = '';
  message = '';
  isLogin = true;

  fullName = '';
  signUpEmail = '';
  signUpPassword = '';
  confirmPassword = '';

  constructor(private router: Router) {}

  loginUser(): void {
    if (this.email.trim() === '' || this.password.trim() === '') {
      this.message = 'please enter email and password';
      return;
    }

    const savedAccounts = JSON.parse(
      localStorage.getItem('accounts') || '[]'
    );

    const user = savedAccounts.find(
      (account: any) =>
        account.email.toLowerCase() === this.email.trim().toLowerCase() &&
        account.password === this.password
    );

    if (!user) {
      this.message = 'invalid email or password';
      return;
    }

    localStorage.setItem('loggedInUser', JSON.stringify(user));

    this.message = 'login successful!';
    this.router.navigate(['/']);
  }

  signUpUser(): void {
    if (
      this.fullName.trim() === '' ||
      this.signUpEmail.trim() === '' ||
      this.signUpPassword.trim() === '' ||
      this.confirmPassword.trim() === ''
    ) {
      this.message = 'please enter all details';
      return;
    }

    if (this.signUpPassword !== this.confirmPassword) {
      this.message = 'password do not match';
      return;
    }

    const savedAccounts = JSON.parse(
      localStorage.getItem('accounts') || '[]'
    );

    const existEmail = savedAccounts.some(
      (account: any) =>
        account.email.toLowerCase() === this.signUpEmail.trim().toLowerCase()
    );

    if (existEmail) {
      this.message = 'email already registered';
      return;
    }

    const userId = Date.now();

    const newAccount = {
      id: userId,
      fullName: this.fullName.trim(),
      email: this.signUpEmail.trim().toLowerCase(),
      password: this.signUpPassword
    };

    savedAccounts.push(newAccount);

    localStorage.setItem('accounts', JSON.stringify(savedAccounts));

    this.email = newAccount.email;
    this.password = '';

    this.fullName = '';
    this.signUpEmail = '';
    this.signUpPassword = '';
    this.confirmPassword = '';

    this.isLogin = true;
    this.message = 'account created successfully! Please login.';
  }
}

