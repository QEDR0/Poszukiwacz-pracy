import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JobService, JobOffer } from '../../services/job';
import { LocalStorage } from '../../services/local-storage';
import { JobItem } from '../job-item/job-item';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, JobItem, FormsModule],
  templateUrl: './job-list.html'
})
export class JobList implements OnInit {
  jobs = signal<JobOffer[]>([]);
  favorites = signal<JobOffer[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  isLoggedIn = signal<boolean>(false);

  searchTerm = signal<string>('');
  selectedCity = signal<string>('');

  filteredJobs = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const city = this.selectedCity();
    
    return this.jobs().filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(term) || 
                            job.company_name.toLowerCase().includes(term);
      const matchesCity = !city || job.candidate_required_location.includes(city);
      return matchesSearch && matchesCity;
    });
  });

  cities = computed(() => {
    const allLocations = this.jobs().map(j => {
      return j.candidate_required_location.split(' (')[0].split(' - ')[0];
    });
    return [...new Set(allLocations)].sort();
  });

  constructor(
    private jobService: JobService,
    private localStorageService: LocalStorage
  ) {}

  ngOnInit(): void {
    this.checkLoginStatus();
    this.loadFavorites();
    this.loadJobs();
  }

  checkLoginStatus(): void {
    this.isLoggedIn.set(!!this.localStorageService.getItem('auth_token'));
  }

  loadJobs(): void {
    this.loading.set(true);
    this.jobService.getJobs().subscribe({
      next: (data) => {
        this.jobs.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Nie udało się pobrać ofert pracy. Spróbuj ponownie później.');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  loadFavorites(): void {
    if (!this.isLoggedIn()) {
      this.favorites.set([]);
      return;
    }
    const saved = this.localStorageService.getItem('favorites') || [];
    this.favorites.set(saved);
  }

  onToggleFavorite(job: JobOffer): void {
    if (!this.isLoggedIn()) return;
    
    const currentFavs = [...this.favorites()];
    const index = currentFavs.findIndex(f => f.id === job.id);
    
    if (index > -1) {
      currentFavs.splice(index, 1);
    } else {
      currentFavs.push(job);
    }
    
    this.favorites.set(currentFavs);
    this.localStorageService.setItem('favorites', currentFavs);
  }

  isFavorite(job: JobOffer): boolean {
    return this.favorites().some(f => f.id === job.id);
  }
}
