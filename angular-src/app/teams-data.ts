import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export class Honour {
  competition!: string;
  titles!: number;
  lastWon!: number;
}

export class Team {
  _id!: string;
  name!: string;
  country!: string;
  city!: string;
  stadium!: string;
  founded!: number;
  rating!: number;
  titles!: number;
  description!: string;
  honours!: Honour[];
}

@Service()
export class TeamsData {
  private http = inject(HttpClient);

  private apiBaseUrl =
    typeof window !== 'undefined' && window.location.port === '4200'
      ? 'http://localhost:3000/api'
      : '/api';

  public async getTeams(): Promise<Team[]> {
    const url = `${this.apiBaseUrl}/teams`;
    return firstValueFrom(this.http.get<Team[]>(url));
  }
}