import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LocalStorage } from '../../services/local-storage';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html'
})
export class Login {
  constructor(
    private localStorageService: LocalStorage,
    private router: Router
  ) {}

  mockLogin() {
    this.localStorageService.setItem('auth_token', 'mocked_token_123');
    this.router.navigate(['/jobs']);
  }
}
