import { TestBed } from '@angular/core/testing';
import { TeamsData } from './teams-data';

describe('TeamsData', () => {
  let service: TeamsData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TeamsData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
