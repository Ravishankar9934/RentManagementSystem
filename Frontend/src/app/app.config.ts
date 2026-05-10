import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

// NGXS Imports
import { NgxsModule } from '@ngxs/store';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { NgxsLoggerPluginModule } from '@ngxs/logger-plugin';

import { routes } from './app.routes';
import { RentState } from './state/rent.state';
import { TenantState } from './state/tenant.state';
import { PropertyState } from './state/property.state';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(), // Allows us to call APIs
    
    // Setup NGXS State Management
    importProvidersFrom(
      NgxsModule.forRoot([RentState,PropertyState, TenantState], {
        developmentMode: true // Enables stricter checks
      }),
      NgxsLoggerPluginModule.forRoot(), // Logs every action to your Chrome console!
      NgxsReduxDevtoolsPluginModule.forRoot() // Connects to the Redux Chrome Extension
    )
  ]
};