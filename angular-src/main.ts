import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { TeamList } from './app/team-list/team-list';

bootstrapApplication(TeamList, appConfig)
  .catch((err) => console.error(err));