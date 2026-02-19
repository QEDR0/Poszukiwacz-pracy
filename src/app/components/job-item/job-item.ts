import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobOffer } from '../../services/job';

@Component({
  selector: 'app-job-item',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './job-item.html'
})
export class JobItem {
  @Input() job!: JobOffer;
  @Input() isFavorite: boolean = false;
  @Input() isLoggedIn: boolean = false;
  @Output() toggleFavorite = new EventEmitter<JobOffer>();

  handleImageError(event: any): void {
    event.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(this.job.company_name)}&background=0D8ABC&color=fff`;
  }
}
