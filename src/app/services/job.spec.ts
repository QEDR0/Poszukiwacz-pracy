import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { JobService } from './job';
import { describe, it, expect, beforeEach } from 'vitest';

describe('JobService', () => {
  let service: JobService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        JobService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(JobService);
  });

  it('should return a list of job offers', () => {
    return new Promise<void>((resolve) => {
      service.getJobs().subscribe(jobs => {
        expect(jobs.length).toBeGreaterThan(0);
        expect(jobs[0]).toHaveProperty('title');
        expect(jobs[0]).toHaveProperty('company_name');
        resolve();
      });
    });
  });

  it('should find a job by its ID', () => {
    return new Promise<void>((resolve) => {
      const mockId = 'mock-1';
      service.getJobById(mockId).subscribe(job => {
        expect(job).toBeDefined();
        expect(job?.id).toBe(mockId);
        resolve();
      });
    });
  });
});
