import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TitlesPipe } from '../titles-pipe';
import { TeamsData, Team } from '../teams-data';

@Component({
  imports: [TitlesPipe],
  selector: 'app-team-list',
  styleUrl: './team-list.css',
  templateUrl: './team-list.html',
})
export class TeamList implements OnInit {
  private teamsData = inject(TeamsData);
  private platformId = inject(PLATFORM_ID);

  stars = [1, 2, 3, 4, 5];
  teams = signal<Team[]>([]);

  private async getTeams(): Promise<void> {
    try {
      this.teams.set(await this.teamsData.getTeams());
    } catch (error) {
      console.error('Error fetching teams:', error);
    }
  }

  ngOnInit(): void {
    // Only call the API in the browser, not while Angular prerenders at build time
    if (isPlatformBrowser(this.platformId)) {
      this.getTeams();
    }
  }
}