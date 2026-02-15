import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LocalStorage } from './services/local-storage';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('JobSeeker');

  constructor(
    private localStorageService: LocalStorage,
    private router: Router
  ) {}

  isLoggedIn(): boolean {
    return !!this.localStorageService.getItem('auth_token');
  }

  logout(): void {
    this.localStorageService.removeItem('auth_token');
    this.router.navigate(['/login']);
  }
}
