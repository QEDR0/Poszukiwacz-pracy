import { TestBed } from '@angular/core/testing';
import { LocalStorage } from './local-storage';
import { describe, it, expect, beforeEach } from 'vitest';

describe('LocalStorage', () => {
  let service: LocalStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LocalStorage]
    });
    service = TestBed.inject(LocalStorage);
    localStorage.clear();
  });

  it('should save and retrieve an item', () => {
    const testData = { id: 1, name: 'Test Offer' };
    service.setItem('test_key', testData);
    
    const retrievedData = service.getItem('test_key');
    expect(retrievedData).toEqual(testData);
  });

  it('should return null for non-existent item', () => {
    const retrievedData = service.getItem('non_existent');
    expect(retrievedData).toBeNull();
  });

  it('should remove an item correctly', () => {
    service.setItem('to_remove', 'some value');
    service.removeItem('to_remove');
    
    expect(service.getItem('to_remove')).toBeNull();
  });
});
