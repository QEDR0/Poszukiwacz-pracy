import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JobService, JobOffer } from '../../services/job';
import { LocalStorage } from '../../services/local-storage';

@Component({
  selector: 'app-job-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './job-details.html'
})
export class JobDetails implements OnInit {
  job: JobOffer | undefined;
  loading: boolean = true;
  favorites: JobOffer[] = [];
  isLoggedIn: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private jobService: JobService,
    private localStorageService: LocalStorage
  ) {}

  ngOnInit(): void {
    this.isLoggedIn = !!this.localStorageService.getItem('auth_token');
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.jobService.getJobById(id).subscribe(data => {
        this.job = data;
        this.loading = false;
      });
    }
    if (this.isLoggedIn) {
      this.favorites = this.localStorageService.getItem('favorites') || [];
    }
  }

  toggleFavorite(): void {
    if (!this.job || !this.isLoggedIn) return;
    const index = this.favorites.findIndex(f => f.id === this.job?.id);
    if (index > -1) {
      this.favorites.splice(index, 1);
    } else {
      this.favorites.push(this.job);
    }
    this.localStorageService.setItem('favorites', this.favorites);
  }

  isFavorite(): boolean {
    return this.isLoggedIn && !!this.job && this.favorites.some(f => f.id === this.job?.id);
  }

  handleImageError(event: any): void {
    if (this.job) {
      event.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(this.job.company_name)}&background=0D8ABC&color=fff`;
    }
  }
}
