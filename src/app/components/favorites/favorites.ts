import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LocalStorage } from '../../services/local-storage';
import { JobOffer } from '../../services/job';
import { JobItem } from '../job-item/job-item';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink, JobItem],
  templateUrl: './favorites.html'
})
export class Favorites implements OnInit {
  favoriteJobs: JobOffer[] = [];

  constructor(private localStorageService: LocalStorage) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.favoriteJobs = this.localStorageService.getItem('favorites') || [];
  }

  onToggleFavorite(job: JobOffer): void {
    const index = this.favoriteJobs.findIndex(f => f.id === job.id);
    if (index > -1) {
      this.favoriteJobs.splice(index, 1);
    }
    this.localStorageService.setItem('favorites', this.favoriteJobs);
  }
}
