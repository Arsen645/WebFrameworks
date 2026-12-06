import { bootstrapApplication } from '@angular/platform-browser';
import { TeamList } from './app/team-list/team-list';
import { config } from './app/app.config.server';

const bootstrap = (context: any) =>
  bootstrapApplication(TeamList, config, context);

export default bootstrap;