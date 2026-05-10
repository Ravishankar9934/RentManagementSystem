// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { RentListComponent } from "./components/rent-list/rent-list.component";

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet, RentListComponent],
//   templateUrl: './app.html',
//   styleUrl: './app.scss',
// })
// export class App {
//   protected readonly title = signal('rent-management-ui');
// }


import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Required for Routing!

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // Must import this to use router-outlet and routerLink
  template: `
    <!-- PERMANENT NAVBAR -->
    <nav style="background: #343a40; padding: 15px; color: white; display: flex; gap: 20px; align-items: center;">
      <h2 style="margin: 0;">🏢 RealEstate Pro</h2>
      
      <!-- Notice routerLink instead of href! routerLinkActive highlights the button if we are on that page -->
      <a routerLink="/dashboard" routerLinkActive="active-link" style="color: white; text-decoration: none;">Dashboard</a>
      <a routerLink="/properties" routerLinkActive="active-link" style="color: white; text-decoration: none;">Manage Properties</a>
      <a routerLink="/tenants" routerLinkActive="active-link" style="color: white; text-decoration: none;">Manage Tenants</a>
      <a routerLink="/rents" routerLinkActive="active-link" style="color: white; text-decoration: none;">Manage Rents</a>
    </nav>

    <!-- DYNAMIC PICTURE FRAME -->
    <!-- The component changes here based on what is clicked above! -->
    <main style="padding: 20px; background: #f8f9fa; min-height: 100vh;">
      <router-outlet></router-outlet> 
    </main>
  `,
  styles: [`
    /* A quick class to show which page is currently active */
    .active-link {
      font-weight: bold;
      border-bottom: 2px solid #007bff;
      padding-bottom: 5px;
    }
  `]
})
export class App {}