import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// 1. ADD THESE AG-GRID IMPORTS
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';

// 2. REGISTER THE MODULE BEFORE BOOTSTRAPPING
ModuleRegistry.registerModules([AllCommunityModule]);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));