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

  constructor(
    private route: ActivatedRoute,
    private jobService: JobService,
    private localStorageService: LocalStorage
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.jobService.getJobById(id).subscribe(data => {
        this.job = data;
        this.loading = false;
      });
    }
    this.favorites = this.localStorageService.getItem('favorites') || [];
  }

  toggleFavorite(): void {
    if (!this.job) return;
    const index = this.favorites.findIndex(f => f.id === this.job?.id);
    if (index > -1) {
      this.favorites.splice(index, 1);
    } else {
      this.favorites.push(this.job);
    }
    this.localStorageService.setItem('favorites', this.favorites);
  }

  isFavorite(): boolean {
    return !!this.job && this.favorites.some(f => f.id === this.job?.id);
  }
}
